const mid = (a, b) => ({x:(a.x + b.x) / 2, y:(a.y + b.y) / 2});
const distance = (a, b, aspect) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);

const instructions = {
  shoulder:{
    frame:'请正对镜头，让双肩和双肘完整入镜。',
    rest:'双臂自然垂下，停一小会儿。',
    move:'轻轻向两侧展开双臂。',
    return:'已看到展臂，缓缓放下双臂。',
    success:'识别到一次展臂与放下。',
    threshold:.18,
    joints:[11,12,13,14]
  },
  legs:{
    frame:'请把镜头稍微侧一点，让双膝、脚跟和前脚掌入镜。',
    rest:'双脚平放，停一小会儿。',
    move:'前脚掌贴地，小幅提起脚跟。',
    return:'已看到提踵，缓缓放下脚跟。',
    success:'识别到一次提踵与落下。',
    threshold:.055,
    joints:[25,26,27,28,29,30,31,32]
  },
  seatedWaist:{
    frame:'请侧坐，让一侧肩膀和同侧髋部完整入镜。',
    rest:'先坐稳，让肩背自然放松。',
    move:'小幅坐直，再轻轻靠回椅背。',
    return:'已看到躯干角度变化，缓缓回到起始姿势。',
    success:'识别到一次坐姿调整与回正。',
    threshold:.085,
    joints:[11,12,23,24]
  },
  standingWaist:{
    frame:'请正对镜头，让双肩、髋部和双脚完整入镜。',
    rest:'把重心放在两脚中间，停一小会儿。',
    move:'双脚留在地面，轻轻换一侧承重。',
    return:'已看到重心移动，缓缓回到中间。',
    success:'识别到一次重心转移与回正。',
    threshold:.10,
    joints:[23,24,27,28]
  }
};

function shoulderFrame(p, visible) {
  if (![11,12,13,14].every(visible)) return null;
  const width = p[12].x - p[11].x;
  if (Math.abs(width) < .08) return null;
  return {values:[Math.min((p[11].x - p[13].x) / width, (p[14].x - p[12].x) / width)]};
}

function legFrame(p, visible, aspect) {
  if (![25,26,27,28,29,30,31,32].every(visible)) return null;
  const scale = (distance(p[25], p[27], aspect) + distance(p[26], p[28], aspect)) / 2;
  if (scale < .07) return null;
  return {values:[(p[31].y - p[29].y) / scale, (p[32].y - p[30].y) / scale],
    anchors:[p[31],p[32]], scale};
}

function seatedWaistFrame(p, visible, aspect, side) {
  const candidates = side === undefined ? [11,12] : [side];
  const shoulder = candidates.find(id => visible(id) && visible(id + 12) && distance(p[id], p[id + 12], aspect) >= .10);
  if (shoulder === undefined) return null;
  const hip = p[shoulder + 12];
  return {values:[Math.atan2((p[shoulder].x - hip.x) * aspect, hip.y - p[shoulder].y)], side:shoulder};
}

function standingWaistFrame(p, visible, aspect) {
  if (![11,12,23,24,27,28].every(visible)) return null;
  const width = Math.abs(p[28].x - p[27].x);
  if (width < .055) return null;
  const feet = mid(p[27],p[28]);
  return {values:[(mid(p[23],p[24]).x - feet.x) / width], anchors:[p[27],p[28]], scale:width * aspect};
}

const readFrame = {
  shoulder:shoulderFrame,
  legs:legFrame,
  seatedWaist:seatedWaistFrame,
  standingWaist:standingWaistFrame
};

export function createOfficeObserver(practice, mode, isVisible) {
  const type = practice === 'waist' ? (mode === 'seated' ? 'seatedWaist' : 'standingWaist') : practice;
  if (!Object.hasOwn(readFrame,type)) return null;
  const guide = instructions[type];
  let baseline, neutral, dwell, moved, side, lastValid, repetitions = 0, lastRecognition = -Infinity;

  function reset() {
    baseline = undefined;
    neutral = undefined;
    moved = false;
    dwell = undefined;
    side = undefined;
    lastValid = undefined;
    lastRecognition = -Infinity;
  }

  function feedback(code, message, tracking = true) {
    return {code, message, tracking, ready:code === 'return' || code === 'recognized', joints:tracking ? [] : guide.joints};
  }

  function update(landmarks, now, aspect = 1, moving = false) {
    const visible = index => isVisible(landmarks?.[index]);
    const frame = landmarks && readFrame[type](landmarks, visible, aspect, side);
    if (!frame) {
      moved = false;
      dwell = undefined;
      neutral = undefined;
      if (lastValid !== undefined && now - lastValid > 650) reset();
      return feedback('outside', guide.frame, false);
    }
    lastValid = now;
    side = frame.side;
    if (!baseline) {
      if (!neutral || frame.values.some((value, index) => Math.abs(value - neutral.values[index]) > guide.threshold * .45)) {
        neutral = {...frame, since:now};
      }
      if (now - neutral.since < 430) return feedback('neutral', guide.rest);
      baseline = frame;
    }
    if (!moving) {
      moved = false;
      dwell = undefined;
      return feedback('ready', '动作已入镜，跟随看山的节奏。');
    }
    if (frame.anchors?.some((point, index) => distance(point, baseline.anchors[index], aspect) > baseline.scale * .15)) {
      moved = false;
      dwell = undefined;
      return feedback('feet', '让前脚掌留在原处，按舒服的幅度练习。');
    }
    const offsets = frame.values.map((value, index) => value - baseline.values[index]);
    const amount = practice === 'waist' ? Math.abs(offsets[0]) : Math.min(...offsets);
    const reached = moved ? amount < guide.threshold * .48 : amount >= guide.threshold;
    if (reached) {
      dwell ??= now;
      if (now - dwell >= 135) {
        moved = !moved;
        dwell = undefined;
        if (!moved) {
          repetitions++;
          lastRecognition = now;
        }
      }
    } else {
      dwell = undefined;
    }
    if (moved) return feedback('return', guide.return);
    if (now - lastRecognition < 1100) return feedback('recognized', guide.success);
    return feedback('move', guide.move);
  }

  return {frameHint:guide.frame, reset, update, get repetitions() {return repetitions;}};
}
