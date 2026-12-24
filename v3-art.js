/* V3 artwork: standalone asset manifest, no changes to saved story data.
   Add transparent PNG/WebP sprites at assets/characters/<name>/<expression>.webp
   and map them below. Original prototype portraits remain fallbacks. */
(()=>{
const scenesWithArt={airport:"assets/backgrounds/changi-arrivals.svg",room:"assets/backgrounds/bugis-apartment.svg"};
const spriteManifest={maya:{},alex:{},sophia:{},noah:{},player:{}};
const cache=new Map();
function available(url){if(!cache.has(url))cache.set(url,new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(true);image.onerror=()=>resolve(false);image.src=url}));return cache.get(url)}
let token=0;
async function syncScene(){
 const seq=++token,scene=document.getElementById("scene"),portrait=document.querySelector(".portrait-frame");
 if(!scene||!portrait||typeof scenes==="undefined"||typeof state==="undefined")return;
 const data=scenes[state.scene];if(!data)return;
 const art=scenesWithArt[data.place];
 const hasArt=art?await available(art):false;
 if(seq!==token)return;
 scene.classList.toggle("has-art",Boolean(hasArt));
 scene.style.setProperty("--scene-illustration",hasArt?'url("'+art+'")':"none");
 const who=data.who==="none"?null:data.who;
 const expression=(data.expression||"neutral");
 const sprite=who&&spriteManifest[who]&&(spriteManifest[who][expression]||spriteManifest[who].neutral);
 const hasSprite=sprite?await available(sprite):false;
 if(seq!==token)return;
 let el=portrait.querySelector(".character-sprite");
 if(hasSprite){if(!el){el=document.createElement("img");el.className="character-sprite";el.alt="";portrait.appendChild(el)}el.src=sprite;el.alt=who+" — "+expression}
 else if(el)el.remove();
}
const observer=new MutationObserver(()=>syncScene());
function start(){const scene=document.getElementById("scene");if(!scene)return;observer.observe(scene,{attributes:true,attributeFilter:["data-place"]});const dialogue=document.getElementById("dialogue");if(dialogue)observer.observe(dialogue,{childList:true,characterData:true,subtree:true});syncScene()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();