(function(root){'use strict';
function viewSlots(mode,index,total){const bar=Math.max(0,Math.min(Math.max(0,total-1),Number.isInteger(index)?index:0));if(mode==='all')return Array.from({length:total},(_,i)=>({index:i,row:0,column:i%4}));if(mode==='one')return total?[{index:bar,row:1,column:0}]:[];const base=Math.floor(bar/4)*4,first=mode==='three'?base-4:base,last=mode==='three'?base+8:base+4,out=[];for(let i=first;i<last;i++)if(i>=0&&i<total)out.push({index:i,row:mode==='three'?Math.floor((i-first)/4):1,column:i%4});return out}
function step(mode,index,delta,total){const size=mode==='one'?1:4;return Math.max(0,Math.min(Math.max(0,total-1),index+delta*size))}
const api={viewSlots,step};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.BeatMapView=api;
})(globalThis);
