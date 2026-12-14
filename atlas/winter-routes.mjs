import { officePractices } from '../office-practice.mjs?v=three-practices';

/** Ink-map geometry for Zoe's shanshui base (1024×576). */
export const winterRoutes = [
  {
    id:'shoulder', color:'#547660',
    points:[[418,405],[390,350],[360,310],[340,270],[400,220],[480,190],[540,170],[580,168]],
    places:[
      {name:'青眉山', art:'60 秒舒展', label:[500,470], at:0},
      {name:'少林寺', art:'易筋经', label:[500,95], at:7}
    ]
  },
  {
    id:'legs', color:'#a46543',
    points:[[740,422],[700,380],[650,340],[600,300],[620,240],[680,200],[720,170],[780,200]],
    places:[
      {name:'山门', art:'起点', label:[860,490], at:0},
      {name:'云亭', art:'五禽戏', label:[740,280], at:4},
      {name:'武当山', art:'十二段锦', label:[840,150], at:7}
    ]
  },
  {
    id:'waist', color:'#597d88',
    points:[[153,373],[180,340],[220,310],[260,290],[300,270],[280,220],[220,160],[180,100]],
    places:[
      {name:'青城山', art:'一椅松风', label:[70,450], at:0},
      {name:'峨眉山', art:'十二桩意', label:[95,55], at:7}
    ]
  },
  {
    id:'eyes', color:'#92704f',
    points:[[324,281],[380,250],[450,220],[520,180],[580,150],[640,130],[700,120]],
    places:[
      {name:'松台', art:'远眺', label:[250,230], at:0},
      {name:'陈家沟', art:'太极拳', label:[760,70], at:6, action:'taiji'}
    ]
  }
].map(route => ({...route, practice:officePractices.find(practice => practice.id === route.id)}));

export const winterFootprints = winterRoutes.flatMap(route => route.points.map(([x,y], index) => ({
  x, y, index, route,
  place:route.places.findLast(place => place.at <= index)
})));

export const practicesPerFootprint = 3;

/**
 * Course nodes use official Liu Kanshan practice cards (workbuddy/cards).
 * Positions sit on the cleaned path stops (former doodle spots).
 */
export const courseTrail = [
  {
    id:'micro', title:'60 秒舒展', detail:'工间快练', action:'micro',
    card:'assets/workbuddy/cards/map-one.webp', x:430, y:420
  },
  {
    id:'seated', title:'一椅松风', detail:'坐姿课程', action:'seated',
    card:'assets/workbuddy/cards/map-two.webp', x:300, y:295
  },
  {
    id:'standing-basic', title:'易筋经三势', detail:'站姿基础', action:'standing-basic',
    card:'assets/workbuddy/cards/map-three.webp', x:560, y:175
  },
  {
    id:'standing-full', title:'易筋经十二势', detail:'完整站姿', action:'standing-full',
    card:'assets/workbuddy/cards/map-master.webp', x:175, y:360
  },
  {
    id:'next', title:'下一程 v2.0', detail:'敬请期待', action:'locked',
    locked:true, card:'assets/workbuddy/cards/map-one.webp', x:680, y:145
  }
];
