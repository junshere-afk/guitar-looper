const assert=require('assert'),core=require('./beat-map-core.js');
const map={bars:Array.from({length:4},()=>({beats:4,degree:0,chord:''})),recordMode:'beat',markers:Array.from({length:17},(_,i)=>i*.5)};
const result=core.applyAnchors(map,[{bar:0,time:0},{bar:1,time:2.4},{bar:2,time:4.4}],8);
assert(Math.abs(result.markers[4]-2.4)<1e-9);assert(Math.abs(result.markers[8]-4.4)<1e-9);assert(Math.abs(result.markers[9]-4.9)<1e-9);assert.equal(result.markers.at(-1),8);
assert.throws(()=>core.applyAnchors(map,[{bar:0,time:0},{bar:1,time:4},{bar:2,time:3}],8));assert.deepStrictEqual(map.markers,Array.from({length:17},(_,i)=>i*.5));
console.log('Anchor interpolation, extrapolation, boundary and validation passed');
