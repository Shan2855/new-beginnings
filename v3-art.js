/* V3 original illustration atlas renderer. No changes to story branching or save schema. */
(()=>{
const locations={airport:[0,0],city:[100,0],room:[0,50],cafe:[100,50],campus:[0,100],office:[100,100]};
const characters={maya:[0,0],alex:[100,0],sophia:[0,100],noah:[100,100]};
const paths={locations:"assets/art/locations.webp",characters:"assets/art/characters.webp",player:"assets/art/player.webp"};
const cache=new Map();
function imageInfo(url){if(!cache.has(url))cache.set(url,new Promise(resolve=>{const im=new Image();im.onload=()=>resolve({w:im.naturalWidth,h:im.naturalHeight});im.onerror=()=>resolve(null);im.src=url}));return cache.get(url)}
let seq=0;
async function sync(){
 const turn=++seq, scene=document.getElementById("scene"), bg=scene?.querySelector(".scene-art"), sprite=document.getElementById("characterArt");
 if(!scene||!sprite||!bg||typeof scenes==="undefined"||typeof state==="undefined")return;
 const data=scenes[state.scene];if(!data)return;
 const pos=locations[data.place]||locations.city;
 const character=characters[data.who]?data.who:"player";
 const url=character==="player"?paths.player:paths.characters;
 const [backgroundInfo,spriteInfo]=await Promise.all([imageInfo(paths.locations),imageInfo(url)]);
 if(turn!==seq)return;
 if(backgroundInfo){
  let tile=bg.querySelector(".background-tile");if(!tile){tile=document.createElement("div");tile.className="background-tile";bg.append(tile)}
  tile.style.setProperty("--cell-ratio",(backgroundInfo.w/2)/(backgroundInfo.h/3));
  tile.style.setProperty("--bg-x",pos[0]+"%");tile.style.setProperty("--bg-y",pos[1]+"%");
 }
 sprite.hidden=!spriteInfo;
 if(spriteInfo){
  const xy=characters[character]||[0,0];
  sprite.dataset.player=String(character==="player");
  sprite.style.setProperty("--sprite-ratio",spriteInfo.w/spriteInfo.h);
  sprite.style.setProperty("--sprite-x",xy[0]+"%");sprite.style.setProperty("--sprite-y",xy[1]+"%");
  sprite.style.backgroundImage='url("'+url+'")';
  sprite.setAttribute("aria-label",character==="player"?state.name:character[0].toUpperCase()+character.slice(1));
 }
}
function start(){
 const scene=document.getElementById("scene"),dialogue=document.getElementById("dialogue");
 if(!scene||!dialogue)return;
 const observer=new MutationObserver(sync); observer.observe(scene,{attributes:true,attributeFilter:["data-place"]});observer.observe(dialogue,{childList:true,characterData:true,subtree:true});
 Object.values(paths).forEach(imageInfo);sync();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();