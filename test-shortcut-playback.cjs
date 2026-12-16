const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync(__dirname+'/app.js','utf8');
const line=prefix=>{const value=source.split(/\r?\n/).find(s=>s.startsWith(prefix));assert(value,prefix);return value};
let seeks=[],played=0;const ctx={abStart:0,ready:true,player:{getPlayerState:()=>2,seekTo:(time)=>seeks.push(time),playVideo:()=>played++},YT:{PlayerState:{PLAYING:1}},window:{practiceManualSeek(){}},refresh(){},Object,Array,Set,Number};vm.createContext(ctx);
vm.runInContext(line('const toA=')+'\n'+line('const shortcutDefaults=')+'\n'+line('Object.assign(shortcutDefaults,')+'\n'+line('const cloneShortcuts=')+'\nthis.test={toA,shortcutDefaults,cloneShortcuts}',ctx);
for(const code of ['Backspace','F14']){assert(ctx.test.shortcutDefaults.toA.includes(code));ctx.test.toA()}
assert.deepStrictEqual(seeks,[0,0]);assert.equal(played,0);
const restored=ctx.test.cloneShortcuts({toA:['F14','F14'],beatMinus10:['F14','F16']});assert.deepStrictEqual(Array.from(restored.toA),['F14']);assert.deepStrictEqual(Array.from(restored.beatMinus10),['F16']);
const beat=fs.readFileSync(__dirname+'/beat-map.js','utf8');const handler=beat.split(/\r?\n/).find(s=>s.startsWith("window.addEventListener('keydown',e=>{if(tapCapture)"));assert(handler);assert(!handler.includes("e.code==='ArrowLeft'"));assert(!handler.includes("e.code==='Backspace'"));
console.log('A=0 Backspace/F14 dispatch, duplicate keys and Beat Map playback key protection passed');
