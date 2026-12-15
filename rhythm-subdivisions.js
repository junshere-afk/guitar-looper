(function(root){'use strict';
function segments(kind,swing=67){const s=Math.max(50,Math.min(80,Number(swing)||67))/100;switch(kind){case 'eighth':return [.5,.5];case 'shuffle':return [s,1-s];case 'triplet':return [1/3,1/3,1/3];case 'sixteenth':return [.25,.25,.25,.25];case 'sixteenthShuffle':return [s/2,(1-s)/2,s/2,(1-s)/2];default:return [1]}}
function activeSegment(start,end,time,lengths){if(!Number.isFinite(start)||!Number.isFinite(end)||!Number.isFinite(time)||end<=start||time<start||time>=end)return -1;const p=(time-start)/(end-start);let edge=0;for(let i=0;i<lengths.length;i++){edge+=lengths[i];if(p<edge||i===lengths.length-1)return i}return -1}
const api={segments,activeSegment};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.RhythmSubdivisions=api;
})(globalThis);
