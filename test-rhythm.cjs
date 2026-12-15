const assert=require('assert'),rhythm=require('./rhythm-subdivisions.js');
for(const [kind,count] of [['quarter',1],['eighth',2],['shuffle',2],['triplet',3],['sixteenth',4],['sixteenthShuffle',4]]){const values=rhythm.segments(kind,67);assert.equal(values.length,count);assert(Math.abs(values.reduce((a,b)=>a+b,0)-1)<1e-9)}
assert.deepStrictEqual(rhythm.segments('shuffle',75),[.75,.25]);assert.deepStrictEqual(rhythm.segments('sixteenthShuffle',60),[.3,.2,.3,.2]);
const s=rhythm.segments('shuffle',75);assert.equal(rhythm.activeSegment(10,12,11.49,s),0);assert.equal(rhythm.activeSegment(10,12,11.5,s),1);assert.equal(rhythm.activeSegment(10,12,12,s),-1);assert.equal(rhythm.activeSegment(10,11,10.75,s),1);assert.equal(rhythm.activeSegment(10,10,10,s),-1);
console.log('Rhythm subdivisions, swing and actual beat timing passed');
