(function(root){'use strict';
const templates={8:[0,7,5,5,0,7,0,7],12:[0,0,0,0,5,5,0,0,7,5,0,7],16:[0,0,0,0,5,5,5,5,0,0,0,0,7,5,0,7]};
function progression(length,quick){const base=templates[length]||templates[12],out=Array.from({length},(_,i)=>base[i%base.length]);if(quick&&length>1)out[1]=5;return out}
function times(map){const counts=map.bars.map(b=>b.beats),markers=map.markers||[],out=[];if(map.recordMode==='bar'){for(let i=0;i<counts.length;i++){const a=markers[i],b=markers[i+1];for(let j=0;j<counts[i];j++)out.push(Number.isFinite(a)&&Number.isFinite(b)&&b>a?a+(b-a)*j/counts[i]:j===0&&Number.isFinite(a)?a:null)}}else for(let i=0;i<counts.reduce((a,b)=>a+b,0);i++)out.push(Number.isFinite(markers[i])?markers[i]:null);return out}
function locate(map,t){const ts=times(map);let count=0;for(let i=0;i<map.bars.length;i++)for(let b=0;b<map.bars[i].beats;b++,count++){const start=ts[count],end=ts[count+1]??(count===ts.length-1?map.markers[map.recordMode==='bar'?map.bars.length:ts.length]:null);if(Number.isFinite(start)&&Number.isFinite(end)&&t>=start&&t<end)return {bar:i,beat:b}}return null}
const api={progression,times,locate};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.BeatMapCore=api;
})(globalThis);
