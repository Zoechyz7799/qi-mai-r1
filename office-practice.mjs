export const officePracticeSeconds = 60;

function step(pose, seconds, cue, motion) {
  return {pose, seconds, cue, motion, breath:'自然呼吸'};
}

export const officePractices = [
  {
    id:'shoulder', scene:'neck', label:'肩膀酸紧', name:'松肩调息',
    question:'此刻肩膀有多紧绷？', measure:'肩膀紧绷度', tip:'动作放小，手臂抬到舒服的位置。',
    plans:{
      seated:[
        step('seatRest', 8, '坐稳，双脚踩实地面。让肩膀放松。'),
        step('spread', 22, '跟着看山，慢慢展开双臂，再轻轻收回。', 'shoulder'),
        step('spread', 22, '再做几次轻柔的展开和收回，保持自然呼吸。', 'shoulder'),
        step('seatRest', 8, '把双手轻轻放回腿上，感受肩膀落下来。')
      ],
      standing:[
        step('rest', 8, '双脚站稳，让双手自然垂下。'),
        step('spread', 22, '轻轻打开双臂，到舒服的位置就收回。', 'shoulder'),
        step('spread', 22, '保持站稳，再缓缓展开和收回，不耸肩。', 'shoulder'),
        step('rest', 8, '双臂落回身侧，自然呼吸。')
      ]
    }
  },
  {
    id:'eyes', label:'眼干眼涩', name:'眨眼远眺',
    question:'此刻眼睛有多干涩？', measure:'眼睛干涩度', tip:'把视线从屏幕移开，听口令就可以跟练。',
    plans:{
      either:[
        step('rest', 8, '视线离开屏幕，轻轻眨几次眼。'),
        step('rest', 20, '找一个远处的物体，让目光自然停在那儿。', 'gaze'),
        step('rest', 12, '放松眉头，轻轻眨眼，保持自然呼吸。'),
        step('rest', 20, '继续看远处，按自己的节奏眨眼。', 'gaze')
      ]
    }
  },
  {
    id:'legs', label:'腿酸腿沉', name:'轻提脚跟',
    question:'此刻腿部有多酸沉？', measure:'腿部酸沉度', tip:'小幅抬落，找到舒服的节奏。',
    plans:{
      seated:[
        step('seatRest', 8, '坐稳，让双脚平放。'),
        step('seatRest', 22, '脚掌前部贴地，缓缓提起脚跟，再轻轻放下。', 'heels'),
        step('seatRest', 22, '继续轻抬轻放，双腿保持放松。', 'heels'),
        step('seatRest', 8, '把脚跟放稳，双腿休息。')
      ],
      standing:[
        step('rest', 8, '扶住稳固的桌沿，双脚站稳。'),
        step('rest', 22, '脚掌前部贴地，双脚跟小幅抬起，再缓缓落下。', 'heels'),
        step('rest', 22, '扶稳桌沿，继续慢慢抬落脚跟。', 'heels'),
        step('rest', 8, '脚跟落稳，放松双腿。')
      ]
    }
  },
  {
    id:'waist', scene:'back', label:'腰背酸痛', name:'腰背回正',
    question:'此刻腰背有多不舒服？', measure:'腰背不适度', tip:'轻轻换个姿势，保持身体在舒服的范围。',
    plans:{
      seated:[
        step('seatRest', 8, '坐在稳定的椅子上，让双脚踩实地面。'),
        step('seatRest', 22, '坐直一点，再轻轻靠回椅背。慢慢交替。', 'back'),
        step('seatRest', 22, '继续轻轻换一下坐姿，让肩背放松。', 'back'),
        step('seatRest', 8, '选一个舒服、有支撑的坐姿。')
      ],
      standing:[
        step('rest', 8, '面对稳固的桌沿站好，把手轻放在桌上。'),
        step('rest', 22, '双脚不离地，轻轻把重心移向一侧，再回到中间。', 'back'),
        step('rest', 22, '换到另一侧，保持幅度小、呼吸自然。', 'back'),
        step('rest', 8, '回到中间，把重心均匀放在双脚上。')
      ]
    }
  }
];

export function officeLesson(practice, mode) {
  const steps = practice.plans[mode] ?? practice.plans.either;
  return {id:'office-' + practice.id, name:practice.name, short:practice.name, tip:practice.tip, ai:false, steps};
}

export function officePose(motion, from, step, elapsed, seated) {
  const rest = seated ? 'seatRest' : 'rest';
  const pulse = (1 - Math.cos(elapsed * Math.PI / 2.6)) / 2;
  if (step.motion === 'shoulder') return motion.sample(rest, step, pulse, seated);
  const points = motion.sample(from, step, elapsed / 2, seated);
  if (step.motion === 'heels') {
    for (const joint of [27,28]) points[joint][1] -= pulse * .04;
    if (!seated) {
      for (const joint of [0,11,12,13,14,15,16,23,24,25,26]) points[joint][1] -= pulse * .025;
    }
  }
  if (step.motion === 'back') {
    const offset = Math.sin(elapsed * Math.PI / 3.5) * .031;
    for (const joint of [0,11,12,13,14,15,16]) points[joint][0] += offset;
  }
  if (step.motion === 'gaze') points[0][1] -= .035 * Math.min(1, elapsed / 2);
  return points;
}
