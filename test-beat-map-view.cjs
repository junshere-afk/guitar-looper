const assert=require('assert'),view=require('./beat-map-view.js');
assert.deepStrictEqual(view.viewSlots('three',0,9).map(x=>[x.index,x.row,x.column]),[[0,1,0],[1,1,1],[2,1,2],[3,1,3],[4,2,0],[5,2,1],[6,2,2],[7,2,3]]);
assert.deepStrictEqual(view.viewSlots('three',8,9).map(x=>[x.index,x.row]),[[4,0],[5,0],[6,0],[7,0],[8,1]]);
assert.deepStrictEqual(view.viewSlots('four',7,10).map(x=>x.index),[4,5,6,7]);assert.deepStrictEqual(view.viewSlots('one',7,10).map(x=>x.index),[7]);assert.equal(view.viewSlots('all',5,10).length,10);assert.equal(view.step('three',4,-1,10),0);assert.equal(view.step('one',9,1,10),9);assert.deepStrictEqual(view.viewSlots('three',0,0),[]);
console.log('Beat Map view windows, edge placeholders and navigation passed');
