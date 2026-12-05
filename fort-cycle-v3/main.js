const $=(s)=>document.querySelector(s);
const turn=$('#turn'),fr=[...document.querySelectorAll('.f')],N=fr.length;
const names=['Frente','Lateral','Traseira','Baú'];
function upd(){
  const r=turn.getBoundingClientRect(),h=turn.offsetHeight-innerHeight;
  const p=Math.min(1,Math.max(0,-r.top/h));
  const x=p*(N-1);
  fr.forEach((f,i)=>{
    const d=x-i,a=Math.abs(d);
    const o=Math.max(0,1-a*1.6);
    f.style.opacity=o;
    f.style.transform=`rotateY(${(-d*28).toFixed(1)}deg) translateX(${(-d*6).toFixed(1)}%) scale(${(1-a*.06).toFixed(3)})`;
  });
  const k=Math.round(x);
  $('#capN').textContent='0'+(k+1);$('#capT').textContent=names[k];$('#bar').style.width=(p*100)+'%';
}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rev').forEach(e=>io.observe(e));
const ck=$('#cookie'),KEY='fc3-cookies';
try{if(!localStorage.getItem(KEY))ck.hidden=false}catch(e){ck.hidden=false}
const close=v=>()=>{try{localStorage.setItem(KEY,v)}catch(e){}ck.hidden=true};
$('#ckSim').onclick=close('sim');$('#ckNao').onclick=close('nao');
