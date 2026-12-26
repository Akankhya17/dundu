// Visual layer only. Content stays in memories.js and main.js.
const sky=document.body.appendChild(document.createElement('canvas'));sky.id='stars';sky.setAttribute('aria-hidden','true');
const x=sky.getContext('2d');let W,H,px=0,py=0,pts=[],warp=0;
function size(){W=sky.width=innerWidth;H=sky.height=innerHeight;pts=Array.from({length:Math.min(260,W*H/4500)},()=>[Math.random()*W,Math.random()*H,Math.random()])}
function stars(t){x.clearRect(0,0,W,H);for(const [a,b,z] of pts){x.globalAlpha=.25+.55*z*Math.abs(Math.sin(t/1800+a));x.fillStyle=z>.8?'#d4b46a':'#efe6cf';x.beginPath();const m=1+warp*z*3;x.arc(W/2+((a+px*z*30+(calm?0:t*z/400))%W-W/2)*m,H/2+(b+py*z*30-H/2)*m,z*1.4+.2+warp*z*2,0,7);x.fill()}warp*=.95;if(!calm)requestAnimationFrame(stars)}
size();stars(0);addEventListener('resize',()=>{size();if(calm)stars(0)});
addEventListener('pointermove',e=>{px=.5-e.clientX/W;py=.5-e.clientY/H});

const _view=view;view=(c,h)=>{_view(c,h);app.style.animation='none';app.offsetWidth;app.style.animation=''};

const _galaxy=galaxy;galaxy=()=>{_galaxy();app.classList.add('cosmos');$$('.planet').forEach((b,i)=>b.onclick=()=>{b.classList.add('dive');timer=setTimeout(chapter,calm?0:650,i)})};
folders[0][2]=galaxy;

// Tap any photo to see it full screen
const box=document.body.appendChild(document.createElement('dialog'));box.id='box';box.onclick=()=>box.close();
const open=img=>{box.innerHTML=img.closest('figure').innerHTML;box.querySelector('img').loading='eager';box.showModal()};
app.addEventListener('click',e=>{if(e.target.matches('.photo img')&&!e.target.closest('.pics'))open(e.target)});
app.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches('.photo img'))open(e.target)});
new MutationObserver(()=>$$('.photo img').forEach(i=>i.tabIndex=0)).observe(app,{childList:true,subtree:true});
