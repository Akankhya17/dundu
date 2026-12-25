const app=document.getElementById('app'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>app.querySelector(s),$$=s=>app.querySelectorAll(s);
let timer;
function view(cls,html){clearTimeout(timer);app.className=cls;app.innerHTML=html;scrollTo(0,0)}
function frame([src,cap]){return `<figure class="photo">${src?`<img src="${src}" alt="${cap}" loading="lazy" onerror="this.outerHTML='<div class=empty>photo not found</div>'">`:'<div class="empty">a photograph belongs here</div>'}<figcaption>${cap}</figcaption></figure>`}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.className='on';setTimeout(()=>t.className='',4000)}

function boot(){
  view('term','<pre></pre><button hidden>Open the archive</button>');
  const text="INITIALIZING ARCHIVE...\nSEARCHING MEMORY DATABASE...\n7 YEARS OF DATA FOUND.\nCONNECTION STATUS: ACTIVE.\n\nWelcome back.",pre=$('pre'),b=$('button');let i=0;
  b.onclick=verify;
  (function type(){i=calm?text.length:i+1;pre.textContent=text.slice(0,i);if(i<text.length)timer=setTimeout(type,text[i-1]=='\n'?350:35);else b.hidden=false})();
}
function verify(){
  view('term',`<form><label for="who">${DATA.askName}</label><input id="who" autocomplete="off" required><button>Verify</button></form>`);
  $('form').onsubmit=e=>{e.preventDefault();view('term',`<p>${DATA.greeting}</p>`);timer=setTimeout(desk,2200)};
}
const folders=[["The Universe of Us.exe","✦",galaxy],["Our Timeline","⌛",timeline],["Friendship_Wrapped.exe","❖",wrapped],["Secret_Files","⚿",secrets],["A_Letter_For_You.txt","✉",letter]];
function desk(){
  view('desk',`<header><h1>The Archive of Us</h1><p>Seven years. Different orbits. Still connected.</p></header><nav>${folders.map(f=>`<button><i>${f[1]}</i>${f[0]}</button>`).join('')}</nav>`);
  $$('nav button').forEach((b,i)=>b.onclick=folders[i][2]);
}
function win(title,body,back=desk,cls=''){
  view('window '+cls,`<div class="bar"><button class="back">Back</button><span>${title}</span></div><section>${body}</section>`);
  $('.back').onclick=back;
}
function galaxy(){
  win('The Universe of Us',`<div class="sky">${DATA.chapters.map((c,i)=>`<button class="planet p${i}"><b>${c.n}</b><span>${c.t}</span></button>`).join('')}</div><button class="go">See the distance between us</button>`,desk,'space');
  $$('.planet').forEach((b,i)=>b.onclick=()=>chapter(i));
  $('.go').onclick=distance;
}
function chapter(i){
  const c=DATA.chapters[i];
  win(`Chapter ${c.n}`,`<h2>${c.t}</h2><p class="note">${c.note}</p><div class="photos l${i<2?'hostel':i<4?'room':i<6?'orbit':'next'}">${c.photos.map(frame).join('')}</div><button class="star">Touch the little star</button><p class="hand" hidden>${c.secret}</p><button class="go">${i<6?'Next chapter':'The distance between us'}</button>`,galaxy,'space');
  $('.star').onclick=()=>$('.hand').hidden=false;
  $('.go').onclick=()=>i<6?chapter(i+1):distance();
}
function distance(){
  // [caption, her star x,y, my star x,y, lines drawn]
  const S=[["Hostel days",185,150,215,150,1],["Separate coaching routines",70,80,330,220,0],["Hostel room visits",140,120,260,180,2],["Drop years, still finding each other",90,200,300,90,4],["The present",180,145,220,155,5]];
  const lines=["M185 150L215 150","M140 120Q220 100 260 180","M140 120Q160 220 260 180","M90 200Q190 90 300 90","M90 200Q220 240 300 90"];
  win('The distance between us',`<svg viewBox="0 0 400 300" role="img" aria-label="Two stars drifting apart and back together">${lines.map(d=>`<path d="${d}"/>`).join('')}<circle r="9" class="her"/><circle r="9" class="me"/></svg><h2></h2><button class="go">Continue</button>`,galaxy,'space');
  let s=0;
  const draw=()=>{const [t,a,b,c,d,n]=S[s];$('h2').textContent=t;$('.her').style.transform=`translate(${a}px,${b}px)`;$('.me').style.transform=`translate(${c}px,${d}px)`;$$('path').forEach((p,i)=>p.classList.toggle('on',i<n))};
  draw();
  $('.go').onclick=()=>{if(++s<S.length)return draw();$('h2').textContent='Funny how life kept changing our coordinates, but somehow we never lost our way to each other.';$('.go').textContent='Read your letter';$('.go').onclick=letter};
}
const rows=a=>`<dl>${a.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
function timeline(){win('Our timeline',rows(DATA.timeline))}
function wrapped(){win('Friendship Wrapped',rows(DATA.wrapped))}
function secrets(){
  win('Secret files',`<button>Hidden photo</button><button>Secret message</button><button>Do not press</button><button>Little things I appreciate</button><button>Hostel case files</button><div id="out"></div>`);
  const o=$('#out'),f=[()=>o.innerHTML=frame(DATA.secretPhoto),()=>o.innerHTML=`<p class="hand">${DATA.secretMessage}</p>`,()=>toast(DATA.alert),()=>o.innerHTML=`<ul>${DATA.appreciate.map(x=>`<li>${x}</li>`).join('')}</ul>`,()=>o.innerHTML=DATA.funny.map(x=>`<p>${x}</p>`).join('')];
  $$('section>button').forEach((b,i)=>b.onclick=f[i]);
}
function letter(){
  view('letter',`<article>${DATA.letterPhoto[0]?frame(DATA.letterPhoto):frame(["",""])}<div class="hand">${DATA.letter.split(/\n\s*\n/).map(p=>`<p>${p}</p>`).join('')}</div><footer><p>Archive status: permanently preserved.</p><p>Until our next adventure.</p></footer><button>Return to the archive</button></article>`);
  $('button').onclick=desk;
}
boot();
