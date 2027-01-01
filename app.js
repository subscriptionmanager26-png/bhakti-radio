/* The app around the player: five tabs, their links, the small player shown on the other tabs, and the jap mala.
   puraanic.com is the radio; #episodes, #prashnavali, #jap, #punya and each Prashnavali's own name open directly. */
const TAB = {episodes:'eps', prashnavali:'ask', jap:'jap', punya:'punya'}, TABNAMES = {hi:['रेडियो','कड़ियाँ','प्रश्नावली','जप','पुण्य'], en:['Radio','Episodes','Ask','Jap','Punya']};
let tab = '';
function onTap(e, run){                          // at once on touch, and also by keyboard
  e.addEventListener('pointerdown', ev => { if(!ev.button) run(); }); e.addEventListener('click', ev => { if(ev.detail === 0) run(); });
}
function nav(h, replace){                        // in: there is a page of ours to go back to
  const u = h ? '#' + h : location.pathname + location.search;
  if(replace) history.replaceState(history.state, '', u); else history.pushState({in:true}, '', u);
  route();
}
function back(to){ if(history.state && history.state.in) history.back(); else nav(to, true); }
function route(){
  const h = location.hash.slice(1).toLowerCase(), p = prashna.P[h], t = p ? 'ask' : TAB[h] || 'radio';
  if(t !== tab){
    const first = !tab; tab = t; root.dataset.tab = t;
    document.querySelectorAll('.view').forEach(v => { v.hidden = v.id !== 'v-' + t; v.scrollTop = 0; }); $('app').inert = t !== 'radio';
    document.querySelectorAll('#tabs button').forEach(b => b.dataset.t === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    if(t === 'eps') openList(); if(t === 'punya') punya.fresh(); if(t === 'radio'){ fit(); uon = -1; follow(true); }
    if(!first || t !== 'radio') track('radio tab', {tab: t});
  }
  if(p) prashna.open(h); else prashna.shut();
}
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
  if(b.dataset.t === tab) return tab === 'radio' || $('v-' + tab).scrollTo({top:0, behavior:'smooth'});
  nav(b.dataset.h, tab !== 'radio');             // so the phone's back button always leads to the radio
});
$('mini').onclick = e => { if(!e.target.closest('#mplay')) nav('', true); };
$('mplay').onclick = e => { e.stopPropagation(); playBtn.click(); };
addEventListener('popstate', route);

/* ---------- jap mala: 108 beads, counted only on this phone ---------- */
const jap = (() => {
const M = [['ram','राम'],['shiv','ॐ नमः शिवाय'],['hanuman','ॐ हं हनुमते नमः'],['krishna','ॐ नमो भगवते वासुदेवाय'],['ganesh','ॐ गं गणपतये नमः'],['durga','ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे']];
const W = {hi:{title:'जप माला',tap:'हर बार जपकर माला को छुइए',today:'आज की माला',all:'कुल माला',days:'लगातार दिन',restart:'माला फिर से शुरू करें',done:'माला पूरी हुई 🙏',pick:'मंत्र चुनिए',keep:'यह गिनती केवल इसी फ़ोन में रहती है।'},
 en:{title:'Jap mala',tap:'Touch the mala each time you chant',today:'malas today',all:'malas in all',days:'days in a row',restart:'Start this mala again',done:'Mala complete 🙏',pick:'Choose a mantra',keep:'This count stays only on this phone.'}};
const NEW = {m:'ram', n:0, all:0, day:'', today:0, row:0}, box = $('japa'), iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
let s = {...NEW}; try{ s = {...NEW, ...JSON.parse(localStorage.getItem('pu_jap') || '{}')}; }catch(_){}
const save = () => { try{ localStorage.setItem('pu_jap', JSON.stringify(s)); }catch(_){} };
const el = (t, c, x) => { const e = document.createElement(t); if(c) e.className = c; if(x !== undefined) e.textContent = x; return e; };
const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
let beads = [], count, stats, say;
function newDay(){                               // a day counts once a whole mala is finished in it
  if(s.day && s.day !== ago(0)){ s.today = 0; if(s.day !== ago(1)) s.row = 0; }
}
function numbers(){
  const d = W[lang]; newDay(); count.textContent = s.n;
  stats.replaceChildren(...[[s.today, d.today], [s.all, d.all], [s.row, d.days]].map(([n, t]) => { const e = el('div'); e.append(el('b', '', n), el('span', '', t)); return e; }));
}
function tap(){
  if(s.n >= 108){ s.n = 0; beads.forEach(b => b.classList.remove('in')); }
  beads[s.n++].classList.add('in'); say.textContent = W[lang].tap;
  if(s.n === 108){
    newDay(); if(s.day !== ago(0)){ s.day = ago(0); s.row++; } s.today++; s.all++;
    say.textContent = W[lang].done + ' ' + punya.got(punya.did('jap')); if(navigator.vibrate) navigator.vibrate([60, 60, 60, 60, 160]); track('radio jap', {mantra: s.m, malas: s.today});
  }else if(navigator.vibrate) navigator.vibrate(12);
  save(); numbers();
}
function draw(){
  const d = W[lang], big = el('button', 'mala'), mid = el('b'), chips = el('div', 'chips'), again = el('button', 'text', d.restart);
  const name = el('span', '', M.find(m => m[0] === s.m)[1]); name.lang = 'hi'; count = el('em'); mid.append(name, count);
  big.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true">' + prashna.ring(108, 47, 1.12) + '</svg>'; big.append(mid); onTap(big, tap);
  beads = [...big.querySelectorAll('circle')]; beads.slice(0, s.n).forEach(b => b.classList.add('in'));
  chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', d.pick);
  for(const [k, t] of M){ const c = el('button', '', t); c.lang = 'hi'; c.setAttribute('aria-pressed', k === s.m); c.onclick = () => choose(k); chips.append(c); }
  stats = el('div', 'stats'); say = el('p', 'say', d.tap); say.setAttribute('role', 'status');
  again.onclick = () => { s.n = 0; save(); draw(); };
  const side = el('div', 'side'); side.append(stats, again, el('p', 'n', d.keep));
  box.replaceChildren(el('h2', 'vh', d.title), chips, big, say, side); numbers();
  const on = chips.querySelector('[aria-pressed=true]'); chips.scrollLeft = on.offsetLeft - 20;
}
function choose(k){ if(s.m !== k){ s.m = k; s.n = 0; save(); } draw(); }
return {draw, choose, get state(){ return s; }};
})();

function names(){                                // called again when the language changes
  document.querySelectorAll('#tabs span').forEach((e, i) => e.textContent = TABNAMES[lang][i]);
  prashna.draw(); jap.draw(); punya.draw(); if(tab === 'eps') drawList();
}
$('lang').addEventListener('click', names);
names(); route();
