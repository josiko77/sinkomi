import { SHOTS } from './shots.js'; import { TL } from './tl.js';
const S = SHOTS.map((s,i)=>({t: i===0?0:+(TL[s.at][0]+(s.off||0)-.35).toFixed(2), part: s.part?1:0}));
import fs from 'fs'; fs.writeFileSync('shots.json', JSON.stringify(S)); console.log(S);
