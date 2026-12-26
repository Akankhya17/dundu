// One continuous journey. Words come from main.js and memories.js.
const root=document.body,act=n=>{root.dataset.act=n;dots.dataset.n=n};
const make=(tag,id,html='')=>{const e=root.appendChild(document.createElement(tag));e.id=id;e.innerHTML=html;return e};
const dots=make('div','acts','<i></i><i></i><i></i><i></i>');act(1);
const img=n=>`<figure class="photo"><img src="p${n}.jpg" alt=""></figure>`;

// Music: song.mp3 if you add one, otherwise an original music-box loop made in the browser
const tune=make('div','tune','<button aria-label="Mute or play music">♪</button><input type="range" min="0" max="1" step=".05" value=".4" aria-label="Volume">');
let on=false,ac,gain,song,started=false,k=0;
function level(){const v=on?+tune.lastChild.value:0;if(song)song.volume=v;if(gain)gain.gain.value=v*.5;tune.classList.toggle('off',!on)}
function note(f,d,v){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d/6);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(gain);o.start(t);o.stop(t+d)}
function synth(){song=null;ac=new(window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.connect(ac.destination);level();
  const chords=[[220,262,330],[175,220,262],[196,247,294],[165,196,247]];
  setInterval(()=>{const c=chords[(k>>3)%4];if(k%8==0)c.forEach(f=>note(f/2,5,.18));note(c[[0,1,2,1,2,0,2,1][k%8]]*(k%16>11?4:2),1.8,.14);k++},520)}
function start(){if(started)return;started=on=true;song=new Audio('song.mp3');song.loop=true;level();song.play().catch(synth)}
addEventListener('click',e=>{if(!tune.contains(e.target))start()});
tune.firstChild.onclick=()=>{if(!started)return start();on=!on;level();if(on){song?.play();ac?.resume()}};
tune.lastChild.oninput=()=>{if(!started)start();level()};

const leap=()=>{if(!calm)warp=1};
const _boot=verify;verify=()=>{_boot();$('form').onsubmit=e=>{e.preventDefault();view('term',`<p>${DATA.greeting}</p>`);timer=setTimeout(()=>{leap();desk()},2200)}};
$('button').onclick=()=>verify();

desk=()=>{act(2);view('title',`<h1>The Archive of Us</h1><p>Seven years. Different orbits. Still connected.</p><button class="go">Continue</button>`);$('.go').onclick=()=>{leap();galaxy()}};

const secret=[['Hidden photo',()=>frame(DATA.secretPhoto)],['Secret message',()=>`<p class="hand">${DATA.secretMessage}</p>`],['Do not press',null],['Little things I appreciate',()=>`<ul>${DATA.appreciate.map(v=>`<li>${v}</li>`).join('')}</ul>`],['Hostel case files',()=>DATA.funny.map(v=>`<p>${v}</p>`).join('')]];
const _sky=galaxy;galaxy=()=>{act(2);_sky();$('.bar .back').remove();$('.bar span').textContent='The Universe of Us';
  const s=$('.sky'),p=[...$$('.planet')];s.insertAdjacentHTML('afterbegin','<em></em><em></em>');
  s.insertAdjacentHTML('afterend',`<div class="files"><h3>Secret files</h3>${secret.map(f=>`<button>✦ <span>${f[0]}</span></button>`).join('')}</div>`);
  $$('.files button').forEach((b,i)=>b.onclick=e=>{e.stopPropagation();start();const f=secret[i][1];if(!f)return toast(DATA.alert);box.innerHTML=f();box.showModal()});
  let a=0,last=0;
  (function orbit(t){if(!s.isConnected)return;if(last&&!calm&&!s.querySelector('.planet:hover,.planet:focus-visible,.dive'))a+=(t-last)/22000;last=t;
    p.forEach((b,i)=>{const r=i%2?.82:1,q=a+i*6.283/7-1.57;b.style.left=50+Math.cos(q)*37*r+'%';b.style.top=50+Math.sin(q)*42*r+'%';b.style.zIndex=Math.round(5+Math.sin(q)*4)});
    requestAnimationFrame(orbit)})(0)};

const _chapter=chapter;chapter=i=>{leap();_chapter(i);app.classList.add('chapter','c'+i)};

distance=()=>{act(2);leap();
  // [caption, her x,y, my x,y, lines, timeline rows]
  const S=[["Hostel days",185,150,215,150,1,[0,1]],["Separate coaching routines",70,80,330,220,1,[2]],["Hostel room visits",140,120,260,180,2,[2]],["Drop years, still finding each other",90,200,300,90,4,[3,4]],["The present",180,145,220,155,5,[5]]];
  const L=["M185 150L215 150","M140 120Q220 100 260 180","M140 120Q160 220 260 180","M90 200Q190 90 300 90","M90 200Q220 240 300 90"];
  win('The distance between us',`<svg viewBox="0 0 400 300" aria-hidden="true">${L.map(d=>`<path d="${d}"/>`).join('')}<circle r="9" class="her"/><circle r="9" class="me"/></svg><h2></h2><dl></dl><button class="go">Continue</button>`,galaxy,'space far');
  let s=0;const draw=()=>{const [t,a,b,c,d,n,r]=S[s];$('h2').textContent=t;$('dl').innerHTML=r.map(j=>`<div><dt>${DATA.timeline[j][0]}</dt><dd>${DATA.timeline[j][1]}</dd></div>`).join('');
    $('.her').style.transform=`translate(${a}px,${b}px)`;$('.me').style.transform=`translate(${c}px,${d}px)`;$$('path').forEach((p,i)=>p.classList.toggle('on',i<n))};
  draw();
  $('.go').onclick=()=>{if(++s<S.length)return draw();$('h2').textContent='Funny how life kept changing our coordinates, but somehow we never lost our way to each other.';$('dl').innerHTML='';$('.go').onclick=()=>{leap();wrapped()}}};

wrapped=()=>{act(3);const d=DATA.wrapped,n=d.length+2,pics=[[1,3,9,20],[16],[6,11],[10,12],[2,8],[17,19],[5,15,4],[20,13],[7,14,18]];let s=0,x0=null;
  view('recap',`<div class="ticks">${'<i></i>'.repeat(n)}</div><div class="stage"></div><div class="nav"><button aria-label="Previous">‹</button><button aria-label="Next">›</button></div>`);
  const st=$('.stage'),[prev,next]=$$('.nav button');
  const draw=()=>{app.dataset.tone=s%5;app.dataset.layout=s%4;const words=s==0?'<h1>Friendship Wrapped</h1>':s<n-1?`<h3>${d[s-1][0]}</h3><p class="${d[s-1][1].length>30?'long':''}">${d[s-1][1]}</p>`:`<h2>Friendship Wrapped</h2>${rows(d)}<button class="go">Read your letter</button>`;
    st.innerHTML=`<div class="pics n${pics[s].length}">${pics[s].map(img).join('')}</div><div class="slide ${s==n-1?'all':''}">${words}</div>`;
    $$('.ticks i').forEach((t,i)=>t.className=i<=s?'on':'');prev.disabled=!s;next.disabled=s==n-1;const g=$('.stage .go');if(g)g.onclick=letter};
  const go=v=>{s=Math.max(0,Math.min(n-1,s+v));draw();scrollTo(0,0)};
  prev.onclick=()=>go(-1);next.onclick=()=>go(1);
  st.onpointerdown=e=>x0=e.clientX;st.onpointerup=e=>{const v=e.clientX-x0;if(Math.abs(v)>50)go(v<0?1:-1)};
  app.onkeydown=e=>{if(app.classList.contains('recap')){if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)}};
  draw();next.focus()};

const _letter=letter;letter=()=>{act(4);_letter()};
