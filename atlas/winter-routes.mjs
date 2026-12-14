import { officePractices } from '../office-practice.mjs?v=three-practices';

export const winterRoutes = [
  {
    id:'shoulder', color:'#547660',
    points:[[815,922],[871,858],[928,803],[879,745],[914,696],[944,633],[952,551],[1042,455]],
    places:[
      {name:'青眉山', art:'六字诀', label:[1056,765], at:0},
      {name:'少林寺', art:'易筋经', label:[903,361], at:7}
    ]
  },
  {
    id:'legs', color:'#a46543',
    points:[[1778,931],[1732,869],[1645,866],[1547,868],[1422,799],[1409,681],[1523,637],[1624,581]],
    places:[
      {name:'佛山', art:'咏春拳', label:[1930,845], at:0},
      {name:'亳州', art:'五禽戏', label:[1555,762], at:4},
      {name:'武当山', art:'十二段锦', label:[1771,501], at:7}
    ]
  },
  {
    id:'waist', color:'#597d88',
    points:[[506,814],[427,864],[317,869],[242,782],[285,657],[365,621],[401,527]],
    places:[
      {name:'青城山', art:'八部长寿功', label:[369,768], at:0},
      {name:'峨眉山', art:'峨眉十二桩', label:[261,536], at:6}
    ]
  },
  {
    id:'eyes', color:'#92704f',
    points:[[438,260],[463,172],[570,213],[755,262],[941,219],[1178,251],[1351,353]],
    places:[
      {name:'崆峒山', art:'八段锦', label:[302,150], at:0},
      {name:'陈家沟', art:'太极拳', label:[1487,262], at:6, action:'taiji'}
    ]
  }
].map(route => ({...route, practice:officePractices.find(practice => practice.id === route.id)}));

export const winterFootprints = winterRoutes.flatMap(route => route.points.map(([x,y], index) => ({
  x, y, index, route,
  place:route.places.findLast(place => place.at <= index)
})));

export const practicesPerFootprint = 3;
