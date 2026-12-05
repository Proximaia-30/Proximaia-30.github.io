/* FORT CYCLE v2 — scroll 3D com fotos reais (sem libs) */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let motionOn = true;

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
$$('.rev').forEach(el => io.observe(el));

/* scroll-driven 3D */
const hero = $('#hero'), heroObj = $('#heroObj');
const turn = $('#turn'), ring = $('#ring3d');
const caps = ['FOTO REAL · @FORTCYCLE_OFICIAL', 'PERFIL · ENTREGA EM TODO O RJ', 'FOTO REAL · @FORTCYCLE_OFICIAL', 'LINHA ESPORTIVA · SOB CONSULTA'];
const turnCap = $('#turnCap');

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const prog = el => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (r.height - innerHeight), 0, 1);
};

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    if (!motionOn) return;
    // hero: produto gira e afunda conforme o scroll
    const p1 = prog(hero);
    const ry = 28 - p1 * 56;          // 28deg -> -28deg
    const rx = 6 - p1 * 10;
    const tz = -p1 * 120;
    const yy = p1 * 60;
    heroObj.style.transform = `translateY(${yy}px) translateZ(${tz}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    // turntable: anel gira 360+ ao longo da seção
    const p2 = prog(turn);
    const rot = p2 * 540;             // 1.5 volta
    ring.style.transform = `translateZ(-320px) rotateY(${-rot}deg)`;
    const idx = Math.round(rot / 90) % 4;
    turnCap.textContent = caps[((idx % 4) + 4) % 4];
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* tilt nos cards de modelos */
$$('.mcard').forEach(card => {
  card.addEventListener('pointermove', e => {
    if (!motionOn) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 7}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

/* parallax na foto da loja */
const lojaImg = $('#lojaImg');
addEventListener('scroll', () => {
  if (!motionOn || !lojaImg) return;
  const r = lojaImg.getBoundingClientRect();
  const off = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
  lojaImg.style.transform = `translateY(${off * -24}px) scale(1.06)`;
}, { passive: true });

/* toggle de movimento */
$('#mov').addEventListener('change', e => {
  motionOn = e.target.checked;
  if (!motionOn) { heroObj.style.transform = ''; ring.style.transform = 'translateZ(-320px)'; lojaImg && (lojaImg.style.transform = ''); }
  else onScroll();
});

/* LGPD */
const ck = $('#cookie'), KEY = 'fc2-cookies';
try {
  if (!localStorage.getItem(KEY)) ck.hidden = false;
  $('#ckSim').onclick = () => { localStorage.setItem(KEY, 'aceito'); ck.hidden = true; };
  $('#ckNao').onclick = () => { localStorage.setItem(KEY, 'recusado'); ck.hidden = true; };
} catch (e) {}
