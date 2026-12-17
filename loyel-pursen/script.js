/* ====== YAHAN APNA SETTING BADLO ====== */
const CONFIG = {
  name: "Anushka",
  music: "assets/music.mp3",

  p1: { options:["Anushka","Jaan","Cute","Darling"],
        answers:["bachu","bachhu","bacchu"],
        ok:"Haan! Meri Bachu hi toh ho tum 💖" },

  p2: { options:["Bandar 🐒","Bhalu 🐻","Sher 🦁","Nahate nahi ho 🚿"],
        shayari:
`Agar mere saath chaloge, to phir kuch kahunga,
Agar mujhe "aap" kahogi, to phir chalunga tere saath.
Daaru peene wale to bahut mil jayenge,
Par mere saath birthday manaogi, to chalo aage badho 💖` },

  p3: { options:["Kabhi nahi","2 baar","10 baar","Roz 100 baar"],
        answers:["1","ek","ek baar","ek bar","1 baar","din me ek baar","din mein ek baar","din me ek bar"],
        ok:"Bilkul sahi! Din mein bas ek baar 😘" },

  // Pyaar bhari baatein (ek ek karke aayengi)
  wishes: [
    "Tum meri zindagi ki sabse khoobsurat wajah ho 💖",
    "Jab ape gal me ak jhapd marte ho rona ajata per acha lagta or gusa bhe ata per sache me acha lagta jab ye sab sochta hu ye nhe bol rha marne ko mar na mat mughe  🤭",
    "Tum saath hoti ho to har din special lagta hai  ✨",
    "ape ldae bhut krte ho hmesa ayese he rh na or ape aj cute lag rhe the 🤭",
    "Tum meri Bachu ho aur hamesha rahogi 🧸",
    "Ye saal tumhare liye khushiyon, sapnon aur pyaar se bhara ho 🎂",
    "Main hamesha tumhare saath hoon, har kadam par 🤝",
    "Happy Birthday meri Bachu 🎉💖"
  ],

  // Last puzzle
  p4: { hint:"Hint: 'I ___ You' wali cheez 😉",
        answers:["pyaar","pyar","love","prem","mohabbat"],
        ok:"Sahi jawab! Ab dekho 🌹" }
};
/* ======================================= */

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const scenes=$$('.scene'), nextBtn=$('#next'), bgm=$('#bgm'), musicBtn=$('#music');
let cur=0;
$('#name').textContent=CONFIG.name;

function toast(t){
  let d=$('#toast');
  if(!d){
    d=document.createElement('div'); d.id='toast';
    d.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:rgba(0,0,0,.75);color:#fff;padding:10px 18px;border-radius:20px;z-index:99;font-size:.85rem;text-align:center;max-width:90vw';
    document.body.append(d);
  }
  d.textContent=t; d.style.display='block';
  clearTimeout(d._t); d._t=setTimeout(()=>d.style.display='none',5000);
}

// ===== Music =====
bgm.src=CONFIG.music; bgm.volume=.8;
bgm.onerror=()=>toast('🎵 Gaana nahi mila: '+CONFIG.music);
function startMusic(){
  return bgm.play().then(()=>{musicBtn.textContent='🎵';})
    .catch(()=>toast('🎵 ()'));
}
musicBtn.onclick=()=>{ if(bgm.paused) startMusic(); else{ bgm.pause(); musicBtn.textContent='🔇'; } };

// ===== Petals =====
function petal(x,y,burst){
  const p=document.createElement('i'); p.className='petal';
  const s=10+Math.random()*16;
  p.style.cssText=`width:${s}px;height:${s*1.3}px;left:${x}px;top:${y}px;background:hsl(${340+Math.random()*20},80%,${40+Math.random()*20}%)`;
  $('#petals').append(p);
  const dx=(Math.random()-.5)*(burst?700:200), peak=burst?-(100+Math.random()*250):0;
  p.animate([
    {transform:'translate(0,0) rotate(0)',opacity:1},
    {transform:`translate(${dx*.6}px,${peak}px) rotate(${Math.random()*360}deg)`,opacity:1,offset:burst?.25:.01},
    {transform:`translate(${dx}px,${innerHeight-y+40}px) rotate(${Math.random()*900}deg)`,opacity:.8}
  ],{duration:3500+Math.random()*3500,easing:'ease-in'}).onfinish=()=>p.remove();
}
const rain=n=>{ for(let i=0;i<n;i++) petal(Math.random()*innerWidth,-20,false); };

// ===== Scene badalna =====
function show(i){
  scenes[cur].classList.remove('active'); cur=i;
  scenes[cur].classList.add('active'); nextBtn.classList.remove('show');
  if(scenes[cur].id==='sw') startWishes();
}
nextBtn.onclick=()=>show(cur+1);

// ===== Balloon =====
$('#balloon').onclick=e=>{
  const b=e.currentTarget, r=b.getBoundingClientRect();
  b.classList.add('pop'); $('#hint').style.display='none';
  for(let i=0;i<110;i++) petal(r.left+r.width/2,r.top+r.height/2,true);
  setTimeout(()=>{$('#hb').classList.add('show');nextBtn.classList.add('show');},500);
  setInterval(()=>petal(Math.random()*innerWidth,-20,false),400);
  startMusic();
};

// ===== Typed puzzle (1, 3 aur last) =====
function puzzle(n,cfg,onOk){
  const box=$('#chips'+n), msg=$('#m'+n), inp=$('#in'+n); let wrong=0;
  (cfg.options||[]).forEach(t=>{
    const b=document.createElement('button'); b.className='chip'; b.textContent=t;
    b.onclick=()=>{b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),500);
      msg.textContent='❌ Wrong! Ye option nahi hai, khud soch ke likho 😜';};
    box.append(b);
  });
  const check=()=>{
    const v=inp.value.toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
    if(cfg.answers.includes(v)){ msg.textContent='✅ '+cfg.ok; onOk(); }
    else{
      wrong++;
      msg.textContent='❌ Galat! Phir se socho 💭'+(cfg.hint&&wrong>=2?'\n'+cfg.hint:'');
      msg.style.whiteSpace='pre-line';
      inp.classList.add('shake'); setTimeout(()=>inp.classList.remove('shake'),500);
    }
  };
  $('#chk'+n).onclick=check;
  inp.onkeydown=e=>{ if(e.key==='Enter') check(); };
}
puzzle(1,CONFIG.p1,()=>{ $('#bd1').classList.add('show'); nextBtn.classList.add('show'); rain(80); });
puzzle(3,CONFIG.p3,()=>{ nextBtn.classList.add('show'); rain(50); });
puzzle(4,CONFIG.p4,()=>{ rain(40); setTimeout(()=>{ show(cur+1); roseFinale(); },1000); });

// ===== Puzzle 2: kisi bhi option par click -> shayari =====
(function(){
  const box=$('#chips2'), out=$('#sh2');
  CONFIG.p2.options.forEach(t=>{
    const b=document.createElement('button'); b.className='chip'; b.textContent=t;
    b.onclick=()=>{
      $$('#chips2 .chip').forEach(c=>c.classList.remove('sel')); b.classList.add('sel');
      out.textContent=CONFIG.p2.shayari; out.classList.add('show');
      nextBtn.classList.add('show'); rain(40);
    };
    box.append(b);
  });
})();

// ===== Pyaar bhari baatein =====
function startWishes(){
  const box=$('#wishes'); if(box.children.length) return;
  let t=800;
  CONFIG.wishes.forEach(w=>{
    setTimeout(()=>{
      const p=document.createElement('p'); p.className='wish'; p.textContent=w; box.append(p);
      p.scrollIntoView({behavior:'smooth',block:'center'}); rain(8);
    },t); t+=2200;
  });
  setTimeout(()=>nextBtn.classList.add('show'),t);
}

// ===== Note (browser me save) =====
const note=$('#note');
try{ note.value=localStorage.getItem('bdayNote')||''; }catch(e){}
$('#save').onclick=()=>{
  try{ localStorage.setItem('bdayNote',note.value);
       $('#saved').textContent='Save ho gaya ✅ '+new Date().toLocaleString(); }
  catch(e){ $('#saved').textContent='Save nahi hua 😢'; }
  nextBtn.classList.add('show');
};

// ===== Gulaab phoot kar Happy Birthday Madam Ji =====
function roseFinale(){
  const r=$('#rose'); r.classList.add('open');
  setTimeout(()=>{
    const b=r.getBoundingClientRect();
    for(let i=0;i<160;i++) petal(b.left+b.width/2,b.top+b.height/2,true);
  },1400);
  setTimeout(()=>$('#myedm').classList.add('show'),1900);
  setTimeout(()=>$('#bye').classList.add('show'),3800);
}

// ===== 3D tilt =====
$$('.tilt').forEach(c=>{
  c.onmousemove=e=>{const r=c.getBoundingClientRect();
    c.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*14}deg)`;};
  c.onmouseleave=()=>c.style.transform='';
});