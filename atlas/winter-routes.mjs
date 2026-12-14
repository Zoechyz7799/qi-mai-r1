import { officePractices } from '../office-practice.mjs?v=three-practices';

// Footprint geometry stays for progress math; place copy is course-facing, not cultural landmarks.
export const winterRoutes = [
  {
    id:'shoulder', color:'#4f6b58',
    points:[[120,520],[220,460],[320,400],[420,340],[520,280],[620,220],[720,160],[820,100]],
    places:[
      {name:'起点', art:'60 秒舒展', label:[80,540], at:0},
      {name:'站姿', art:'易筋经', label:[840,80], at:7}
    ]
  },
  {
    id:'legs', color:'#6a7d63',
    points:[[180,560],[280,500],[380,440],[480,380],[580,320],[680,260],[780,200],[880,140]],
    places:[
      {name:'坐姿', art:'一椅松风', label:[140,580], at:0},
      {name:'基础', art:'三势', label:[720,220], at:4},
      {name:'完整', art:'十二势', label:[900,120], at:7}
    ]
  },
  {
    id:'waist', color:'#5c7366',
    points:[[100,480],[200,420],[300,360],[400,300],[500,240],[600,180],[700,120]],
    places:[
      {name:'腰背', art:'回正', label:[60,500], at:0},
      {name:'舒展', art:'阶梯', label:[720,100], at:6}
    ]
  },
  {
    id:'eyes', color:'#6d7f68',
    points:[[160,440],[260,380],[360,320],[460,260],[560,200],[660,140],[760,80]],
    places:[
      {name:'眼部', art:'远眺', label:[120,460], at:0},
      {name:'下一程', art:'敬请期待', label:[780,60], at:6, locked:true}
    ]
  }
].map(route => ({...route, practice:officePractices.find(practice => practice.id === route.id)}));

export const winterFootprints = winterRoutes.flatMap(route => route.points.map(([x,y], index) => ({
  x, y, index, route,
  place:route.places.findLast(place => place.at <= index)
})));

export const practicesPerFootprint = 3;

/** Visual course staircase — open nodes map to real practice entries. */
export const courseTrail = [
  {id:'micro', title:'60 秒舒展', detail:'工间部位快练', action:'micro'},
  {id:'seated', title:'坐姿 · 一椅松风', detail:'完整坐姿课程', action:'seated'},
  {id:'standing-basic', title:'站姿 · 易筋经基础三势', detail:'端侧 AI 视觉跟练', action:'standing-basic'},
  {id:'standing-full', title:'完整 · 易筋经十二势', detail:'端侧 AI 视觉跟练', action:'standing-full'},
  {id:'next', title:'下一程 · 更多东方导引（v2.0 敬请期待）', detail:'尚未开放', action:'locked', locked:true}
];
