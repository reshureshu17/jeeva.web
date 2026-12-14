// PERSONALISE THESE THREE VALUES BEFORE SHARING
const FRIEND_NAME = "Jeeva❤️";
const YOUR_NAME = "Reshu🖤";

// Update the visible name placeholders
["friendNameHero","friendNameNote","friendNameFinal"].forEach(id => {
  document.getElementById(id).textContent = FRIEND_NAME;
});
document.getElementById("yourNameSign").textContent = YOUR_NAME;
document.getElementById("footerYear").textContent = new Date().getFullYear();

// Starfield canvas
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  stars = Array.from({length: Math.min(150, Math.floor(innerWidth/7))}, () => ({
    x: Math.random()*innerWidth, y: Math.random()*innerHeight,
    r: Math.random()*1.4+.2, a: Math.random()*.65+.15, speed: Math.random()*.008+.002
  }));
}
function drawStars() {
  ctx.clearRect(0,0,innerWidth,innerHeight);
  stars.forEach(s => {
    s.a += Math.sin(Date.now()*s.speed)*.002;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(229,207,255,${Math.max(.12,Math.min(.8,s.a))})`; ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
resizeStars(); drawStars(); addEventListener("resize", resizeStars);

// Gentle reveal as sections enter view
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add("visible"); });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.getElementById("beginBtn").addEventListener("click", () => {
  document.getElementById("note").scrollIntoView({behavior:"smooth"});
  toast("Your little universe is just getting started ✦");
});

// Photo viewer
const lightbox = document.getElementById("lightbox");
document.querySelectorAll(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    if (!img || img.style.display === "none" || !img.complete || img.naturalWidth === 0) {
      toast("Add your photo in the photos folder to see it here.");
      return;
    }
    document.getElementById("lightboxImage").src = img.src;
    document.getElementById("lightboxCaption").textContent = card.dataset.caption;
    lightbox.classList.add("open");
  });
});
function closeLightbox(){ lightbox.classList.remove("open"); }
document.getElementById("lightboxClose").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});

// Wish button + sparkle burst
function burstAt(x,y,count=28) {
  const symbols=["✦","✧","♡","·","✷"];
  for(let i=0;i<count;i++){
    const el=document.createElement("span");
    el.className="sparkle"; el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left=x+"px"; el.style.top=y+"px";
    const angle=Math.random()*Math.PI*2, distance=50+Math.random()*150;
    el.style.setProperty("--x",Math.cos(angle)*distance+"px");
    el.style.setProperty("--y",Math.sin(angle)*distance+"px");
    el.style.color=["#e8c8ff","#f6c9e7","#b9c9ff"][i%3];
    document.body.appendChild(el); setTimeout(()=>el.remove(),1400);
  }
}
document.getElementById("wishBtn").addEventListener("click",e=>{
  const r=e.currentTarget.getBoundingClientRect();
  burstAt(r.left+r.width/2,r.top+r.height/2,40);
  document.getElementById("wishMessage").textContent="Your wish has been sent to the stars. Keep believing. ✨";
  e.currentTarget.textContent="Wish made ♡";
});

// Final gift
document.getElementById("giftBtn").addEventListener("click",e=>{
  document.getElementById("finalLetter").classList.add("show");
  document.getElementById("giftIcon").textContent="💝";
  const r=e.currentTarget.getBoundingClientRect(); burstAt(r.left+r.width/2,r.top,45);
  e.currentTarget.textContent="A little love, just for you";
  e.currentTarget.disabled=true;
});

// Optional ambient sound toggle: uses a soft generated tone, no audio file needed.
let audioCtx=null, oscillator=null, gain=null, soundOn=false;
const soundToggle=document.getElementById("soundToggle");
soundToggle.addEventListener("click",()=>{
  if(!soundOn){
    try{
      audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)();
      oscillator=audioCtx.createOscillator(); gain=audioCtx.createGain();
      oscillator.type="sine"; oscillator.frequency.value=220;
      gain.gain.value=.012; oscillator.connect(gain); gain.connect(audioCtx.destination);
      oscillator.start(); soundOn=true; soundToggle.innerHTML="♫ <span>Sound on</span>";
      toast("A soft ambient tone is on.");
    }catch(err){toast("Sound is unavailable in this browser.");}
  }else{
    if(oscillator){oscillator.stop();oscillator=null;}
    soundOn=false; soundToggle.innerHTML="♫ <span>Sound off</span>";
  }
});

let toastTimer;
function toast(message){
  const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
