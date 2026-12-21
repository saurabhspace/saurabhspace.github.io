const $=id=>document.getElementById(id);
const hero=document.querySelector('.hero'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let hindi=false, delay;
$('tools').hidden=false;
$('enter').onclick=e=>{
 e.preventDefault();
 clearTimeout(delay);
 hero.classList.add('lit');
 delay=setTimeout(()=>{
  $('invitation').focus({preventScroll:true});
  $('invitation').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
 },reduced.matches?0:1100);
};
addEventListener('scroll',()=>{if(scrollY>65) hero.classList.add('lit')},{passive:true});
$('replay').onclick=()=>{
 clearTimeout(delay);
 scrollTo({top:0,behavior:'instant'});
 hero.classList.remove('lit');
 hero.getAnimations({subtree:true}).filter(a=>a.animationName).forEach(a=>{a.currentTime=0;a.play()});
 $('enter').focus({preventScroll:true});
};
const eventTime=Date.parse('2026-12-26T12:00:00+05:30');
function clock(){
 const s=Math.ceil((eventTime-Date.now())/1000);
 if(s<=0){$('clock').hidden=true;$('clock').replaceChildren();return}
 const units=hindi?['दिन','घंटे','मिनट','सेकंड']:['Days','Hours','Minutes','Seconds'];
 $('clock').innerHTML=[s/86400,s/3600%24,s/60%60,s%60].map((x,i)=>'<div><b>'+String(Math.floor(x)).padStart(2,'0')+'</b><small>'+units[i]+'</small></div>').join('');
}
function language(){
 document.documentElement.lang=hindi?'hi':'en';
 document.querySelectorAll('[data-hi]').forEach(el=>{
  el.dataset.en??=el.textContent;
  el.textContent=hindi?el.dataset.hi:el.dataset.en;
 });
 $('lang').textContent=hindi?'English':'हिन्दी';
 $('lang').lang=hindi?'en':'hi';
 $('sound').title=hindi?'संगीत':'Music';
 $('sound').setAttribute('aria-label',$('sound').title);
 const msg=hindi?'आयम इन्फ्राटेक के नए कार्यालय के शुभारंभ पर आप सादर आमंत्रित हैं। 26 दिसंबर 2026, पांवटा साहिब। शुभारंभ दोपहर 12 बजे और भोजन दोपहर 1 बजे।':'Please join us for the opening of Ayam Infratech’s new office in Paonta Sahib on 26 December 2026 at 12:00 PM, followed by lunch at 1:00 PM IST.';
 $('share').href='https://wa.me/?text='+encodeURIComponent(msg+'\nhttps://saurabhspace.github.io/ayam/draft/');
 clock();
}
$('lang').onclick=()=>{hindi=!hindi;language()};
language();setInterval(clock,1000);
let ctx,loop;
const notes=[50,57,62,64,69,66,64,57,47,54,59,62,66,64,62,54,43,50,57,62,64,62,57,50,45,52,57,59,64,62,59,57];
function melody(){
 const now=ctx.currentTime;
 notes.forEach((n,i)=>{
  const start=now+i*.72,osc=ctx.createOscillator(),vol=ctx.createGain();
  osc.frequency.value=440*2**((n-69)/12);
  vol.gain.setValueAtTime(0,start);
  vol.gain.linearRampToValueAtTime(i%8===0?.095:.055,start+.08);
  vol.gain.exponentialRampToValueAtTime(.0001,start+3.4);
  osc.connect(vol).connect(ctx.destination);osc.start(start);osc.stop(start+3.5);
 });
}
function silence(){
 clearInterval(loop);if(ctx)ctx.close();ctx=null;
 $('sound').setAttribute('aria-pressed','false');
}
$('sound').onclick=async()=>{
 if(ctx){silence();return}
 try{
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  await ctx.resume();if(!ctx)return;
  melody();loop=setInterval(melody,23040);
  $('sound').setAttribute('aria-pressed','true');
 }catch{silence();$('sound').hidden=true}
};
addEventListener('pagehide',silence);
