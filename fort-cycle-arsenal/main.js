/* FORT CYCLE — demo Próxima IA (adaptado do template Alba / Arsenal Pages) */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const body = document.body;

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .14 });
$$('.card, .pratica, .momentos, .hero__txt, .anel, .cliente').forEach(el => { el.classList.add('rev'); io.observe(el); });

/* ---------- atmosphere parallax ---------- */
const atm = $('#atm');
let px = 0, py = 0, tx = 0, ty = 0, raf = null;
const loop = () => {
  px += (tx - px) * .06; py += (ty - py) * .06;
  atm.style.setProperty('--px', px.toFixed(3));
  atm.style.setProperty('--py', py.toFixed(3));
  if (Math.abs(tx - px) > .001 || Math.abs(ty - py) > .001) raf = requestAnimationFrame(loop);
  else raf = null;
};
addEventListener('pointermove', e => {
  if (!body.classList.contains('mov-on')) return;
  tx = (e.clientX / innerWidth - .5) * 2;
  ty = (e.clientY / innerHeight - .5) * 2;
  if (!raf) raf = requestAnimationFrame(loop);
}, { passive: true });

/* ---------- product stage: tilt + swap ---------- */
const stage = $('#stage'), img = $('#modeloImg');
let sx = 0, sy = 0, stx = 0, sty = 0, sraf = null;
const sloop = () => {
  sx += (stx - sx) * .08; sy += (sty - sy) * .08;
  stage.style.transform = `perspective(1100px) rotateX(${(sy * -7).toFixed(2)}deg) rotateY(${(sx * 9).toFixed(2)}deg)`;
  if (Math.abs(stx - sx) > .002 || Math.abs(sty - sy) > .002) sraf = requestAnimationFrame(sloop);
  else sraf = null;
};
const tiltTo = (x, y) => { if (!body.classList.contains('mov-on')) return; stx = x; sty = y; if (!sraf) sraf = requestAnimationFrame(sloop); };
stage.addEventListener('pointermove', e => {
  const r = stage.getBoundingClientRect();
  tiltTo((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
});
stage.addEventListener('pointerleave', () => tiltTo(0, 0));
stage.addEventListener('pointerdown', e => { stage.setPointerCapture(e.pointerId); });
stage.addEventListener('pointerup', () => tiltTo(0, 0));

/* model selector */
const finish = $('#finish'), nome = $('#finishNome'), dica = $('#dica'), orbitLabel = document.querySelector('.orbit-label span');
const preload = $$('#finish button').map(b => { const i = new Image(); i.src = b.dataset.img; return i; });
finish.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#finish button').forEach(x => x.classList.toggle('selected', x === b));
  stage.classList.add('trocando');
  setTimeout(() => {
    img.src = b.dataset.img;
    img.alt = b.dataset.nome + ' da Fort Cycle';
    nome.textContent = b.dataset.nome;
    dica.textContent = 'Arraste para inclinar';
    const idx = [...finish.children].indexOf(b) + 1;
    orbitLabel.textContent = 'MODELO / 0' + idx;
    stage.classList.remove('trocando');
  }, 260);
});

/* ---------- scene switcher ---------- */
const scenes = ['Noite azul', 'Céu aberto', 'Grafite'];
const cena = $('#cena'), cenaNome = $('#cenaNome');
cena.addEventListener('click', () => {
  const s = (parseInt(body.dataset.scene) + 1) % scenes.length;
  body.dataset.scene = s;
  cenaNome.textContent = scenes[s];
});

/* ---------- motion toggle ---------- */
const mov = $('#mov');
const setMov = on => { body.classList.toggle('mov-on', on); if (!on) { tiltTo(0, 0); tx = ty = 0; } };
body.classList.add('mov-on');
mov.addEventListener('change', () => setMov(mov.checked));

/* ---------- LGPD cookie banner ---------- */
const ck = $('#cookie'), KEY = 'fc-cookies';
try {
  if (!localStorage.getItem(KEY)) ck.hidden = false;
  $('#ckSim').onclick = () => { localStorage.setItem(KEY, 'aceito'); ck.hidden = true; };
  $('#ckNao').onclick = () => { localStorage.setItem(KEY, 'recusado'); ck.hidden = true; };
} catch (e) { /* sem storage: deixa oculto */ }

/* ---------- nav pill: marca seção ativa ---------- */
const links = $$('.pill-nav a');
const secIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const id = '#' + e.target.id;
  links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === id));
}), { rootMargin: '-40% 0px -55% 0px' });
['loja', 'modelos', 'clientes', 'contato'].forEach(id => { const el = document.getElementById(id); if (el) secIO.observe(el); });
