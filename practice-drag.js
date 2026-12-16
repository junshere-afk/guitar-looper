(function(root){'use strict';
function outside(rect,x,y){return Number.isFinite(x)&&Number.isFinite(y)&&(x<rect.left||x>rect.right||y<rect.top||y>rect.bottom)}
function remove(songs,id){const index=songs.findIndex(song=>song.id===id);if(index<0)return null;return {song:songs[index],index,songs:songs.filter(song=>song.id!==id)}}
function restore(songs,removed){if(!removed||songs.some(song=>song.id===removed.song.id))return null;const result=songs.slice();result.splice(Math.min(removed.index,result.length),0,removed.song);return result}
const api={outside,remove,restore};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.PracticeDrag=api;
})(globalThis);
