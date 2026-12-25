// Visual layer only. Content stays in memories.js and main.js.
const sky=document.body.appendChild(document.createElement('canvas'));sky.id='stars';sky.setAttribute('aria-hidden','true');
const x=sky.getContext('2d');let W,H,px=0,py=0,pts=[];
function size(){W=sky.width=innerWidth;H=sky.height=innerHeight;pts=Array.from({length:Math.min(260,W*H/4500)},()=>[Math.random()*W,Math.random()*H,Math.random()])}
function stars(t){x.clearRect(0,0,W,H);for(const [a,b,z] of pts){x.globalAlpha=.25+.55*z*Math.abs(Math.sin(t/1800+a));x.fillStyle=z>.8?'#d4b46a':'#efe6cf';x.beginPath();x.arc((a+px*z*30+(calm?0:t*z/400))%W,b+py*z*30,z*1.4+.2,0,7);x.fill()}if(!calm)requestAnimationFrame(stars)}
size();stars(0);addEventListener('resize',()=>{size();if(calm)stars(0)});
addEventListener('pointermove',e=>{px=.5-e.clientX/W;py=.5-e.clientY/H});

const _view=view;view=(c,h)=>{_view(c,h);app.style.animation='none';app.offsetWidth;app.style.animation=''};

const _galaxy=galaxy;galaxy=()=>{_galaxy();app.classList.add('cosmos');$$('.planet').forEach((b,i)=>b.onclick=()=>{b.classList.add('dive');timer=setTimeout(chapter,calm?0:650,i)})};
folders[0][2]=galaxy;

folders[2][2]=()=>{
  const d=DATA.wrapped,n=d.length+2;let s=0;
  view('recap',`<div class="ticks">${'<i></i>'.repeat(n)}</div><button class="back">Back</button><div class="stage" tabindex="0"></div>`);
  $('.back').onclick=desk;
  const st=$('.stage'),draw=()=>{
    app.dataset.tone=s%5;
    st.innerHTML=s==0?'<div class="slide"><h1>Friendship Wrapped</h1></div>':s<n-1?`<div class="slide"><h3>${d[s-1][0]}</h3><p class="${d[s-1][1].length>30?'long':''}">${d[s-1][1]}</p></div>`:`<div class="slide all"><h2>Friendship Wrapped</h2>${rows(d)}</div>`;
    $$('.ticks i').forEach((t,i)=>t.className=i<=s?'on':'')};
  const go=k=>{s=Math.max(0,Math.min(n-1,s+k));draw()};
  st.onclick=e=>go(e.clientX<innerWidth/3?-1:1);
  st.onkeydown=e=>{if(['ArrowRight','Enter',' '].includes(e.key)){e.preventDefault();go(1)}if(e.key=='ArrowLeft')go(-1)};
  draw();st.focus();
};

// Tap any photo to see it full screen
const box=document.body.appendChild(document.createElement('dialog'));box.id='box';box.onclick=()=>box.close();
const open=img=>{box.innerHTML=img.closest('figure').innerHTML;box.querySelector('img').loading='eager';box.showModal()};
app.addEventListener('click',e=>{if(e.target.matches('.photo img'))open(e.target)});
app.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches('.photo img'))open(e.target)});
new MutationObserver(()=>$$('.photo img').forEach(i=>i.tabIndex=0)).observe(app,{childList:true,subtree:true});
