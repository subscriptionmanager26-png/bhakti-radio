/* The Prashnavali tab: five old ways of asking a question, one engine. Each opens as a sheet over the app, so the radio keeps
   playing, and has its own link: puraanic.com/ramshalaka, /hanuman, /krishna, /ganesh, /durga.
   The question itself is never asked for, stored or sent. */
window.prashna = (() => {
const D = window.PRASHNA_DATA, words = s => s.trim().split(/\s+/), nums = (a, b) => Array.from({length: Math.abs(b - a) + 1}, (_, i) => a + i * Math.sign(b - a || 1));
const table = s => s.split('\n').map(l => { const [g, hi, en, doHi, doEn] = l.split('|'); return {g: +g, hi, en, todo: doHi && {hi: doHi, en: doEn}}; });
/* paper, accent, ink, muted, tint, line, cell */
const P = {
 ramshalaka:{kind:'letters', grid:words(PRASHNA_RAM_GRID), cols:15, every:9, answers:PRASHNA_RAM, colour:['#FBEBC8','#A3241A','#4A140B','#74402F','#F2D79C','#D9B06A','#FFF7E3'], jap:'ram',
  hi:{name:'श्रीराम शलाका', big:'राम', how:'एक अक्षर छुइए, चौपाई में उत्तर पाइए', size:'225 अक्षर, 9 चौपाइयाँ', lead:'आँखें बंद कीजिए, श्रीराम को याद कीजिए और अपना एक प्रश्न मन में रखिए।', sub:'उत्तर रामचरितमानस की नौ चौपाइयों में से एक में मिलेगा।'},
  en:{name:'Shri Ram Shalaka', big:'राम', how:'Touch a letter, get a verse', size:'225 letters, 9 verses', lead:'Close your eyes, remember Shri Ram, and hold one question in your mind.', sub:'The answer comes as one of nine verses of the Ramcharitmanas.'}},
 hanuman:{kind:'triangle', grid:words('1 43 32 21 35 12 4 23 15 48 9 30 22 49 42 6 38 41 19 36 20 47 13 37 8 31 3 45 25 24 16 29 34 33 26 40 14 46 10 27 5 17 7 44 39 28 18 11 2').map(Number), answers:table(D.hanuman), colour:['#FFE3CF','#B83A0B','#4A1A05','#7C3F1D','#FFC9A6','#E8935A','#FFF6EE'], jap:'hanuman', mantra:'ॐ हं हनुमते नमः',
  eps:{1:['414','649','411','468','631','410'], 0:['439','464','465','409']},
  hi:{name:'हनुमान प्रश्नावली', big:'हनुमान', how:'त्रिकोण में एक अंक चुनिए', size:'49 अंकों का त्रिकोण', lead:'पहले श्रीराम को, फिर हनुमान जी को याद कीजिए और अपना प्रश्न मन में रखिए।', sub:'यह त्रिकोण हनुमान ज्योतिष की परंपरा से आया है। हर अंक का अपना उत्तर है।', ep:'हनुमान जी की यह कथा सुनिए'},
  en:{name:'Hanuman Prashnavali', big:'हनुमान', how:'Choose a number in the triangle', size:'A triangle of 49 numbers', lead:'Remember Shri Ram, then Hanuman ji, and hold your question in your mind.', sub:'This triangle comes from the Hanuman Jyotish tradition. Every number has its own answer.', ep:'Hear this story of Hanuman ji'}},
 krishna:{kind:'letters', grid:words(PRASHNA_KRISHNA_GRID), cols:18, every:12, answers:PRASHNA_KRISHNA, colour:['#D8ECF0','#0D5877','#0B2C3D','#35586A','#A9D3DC','#79B0BF','#F4FBFC'], jap:'krishna',
  hi:{name:'श्रीकृष्ण शलाका', big:'कृष्ण', how:'कृष्ण लीला की चौपाई में उत्तर', size:'324 अक्षर, 12 चौपाइयाँ', lead:'आँखें बंद कीजिए, श्रीकृष्ण को याद कीजिए और अपना एक प्रश्न मन में रखिए।', sub:'उत्तर श्रीकृष्ण के चरित की बारह चौपाइयों में से एक में मिलेगा।'},
  en:{name:'Shri Krishna Shalaka', big:'कृष्ण', how:'An answer from Krishna’s story', size:'324 letters, 12 verses', lead:'Close your eyes, remember Shri Krishna, and hold one question in your mind.', sub:'The answer comes as one of twelve verses about Shri Krishna’s life.'}},
 ganesh:{kind:'numbers', grid:nums(1, 64), cols:8, answers:table(D.ganesh), colour:['#E7F0D0','#3C6619','#1F330C','#4C5F35','#CBE09F','#9CBB69','#FAFDF1'], jap:'ganesh', mantra:'ॐ गं गणपतये नमः',
  hi:{name:'गणेश प्रश्नावली', big:'गणेश', how:'काम अटका हो तो पूछिए', size:'64 अंक', lead:'विघ्न हरने वाले गणेश जी को याद कीजिए और अपना प्रश्न मन में रखिए।', sub:'जब किसी काम का निर्णय न हो पा रहा हो, तब इसे पूछने की परंपरा है।'},
  en:{name:'Ganesh Prashnavali', big:'गणेश', how:'For work that is stuck', size:'64 numbers', lead:'Remember Ganesh ji, remover of obstacles, and hold your question in your mind.', sub:'By tradition this is asked when a decision will not come.'}},
 durga:{kind:'numbers', round:true, grid:[...nums(15, 11), ...nums(10, 6), ...nums(1, 5)], cols:5, answers:table(D.durga), colour:['#FCE0E6','#A6123F','#46081C','#7A3348','#F6BECA','#E08FA3','#FFF6F8'], jap:'durga', mantra:'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे',
  hi:{name:'नवदुर्गा प्रश्नावली', big:'दुर्गा', how:'माँ से मार्ग पूछिए', size:'15 अंक', lead:'माँ दुर्गा को याद कीजिए और अपना प्रश्न मन में रखिए।', sub:'पंद्रह अंकों में से एक आपका उत्तर है।'},
  en:{name:'Navadurga Prashnavali', big:'दुर्गा', how:'Ask the Mother for the way', size:'15 numbers', lead:'Remember Mother Durga and hold your question in your mind.', sub:'One of fifteen numbers holds your answer.'}}
};
const W = {
 hi:{title:'मन में कोई प्रश्न है?', intro:'प्रश्न मन में रखिए, अक्षर या अंक छुइए और उत्तर पाइए। प्रश्न लिखना नहीं है, वह केवल आपके मन में रहेगा।', secret:'प्रश्न लिखना नहीं है, वह केवल आपके मन में रहेगा।',
  ready:'प्रश्न मन में रख लिया', three:'आप आज तीन प्रश्न पूछ चुके हैं। परंपरा कहती है कि एक दिन में इससे ज़्यादा न पूछें, बाकी कल पूछिए।', still:'फिर भी पूछना है',
  chant:'यह मंत्र ग्यारह बार जपिए', chant2:'हर बार जपकर गोले को छुइए', pass:'सीधे अंक चुनें',
  letters:'अब जिस अक्षर पर मन रुके, उसे छुइए', numbers:'अब जिस अंक पर मन रुके, उसे छुइए', slide:'या उँगली फिराइए और जहाँ मन कहे वहाँ उठा लीजिए', run:n => 'हर ' + (n === 9 ? 'नौवाँ' : 'बारहवाँ') + ' अक्षर जुड़कर चौपाई बन रही है…', skip:'सीधे उत्तर देखें',
  good:'शुभ उत्तर', wait:'ठहरकर सोचने का उत्तर', mean:'चौपाई का अर्थ', where:'यह कब कही गई', todo:'साथ में यह करें', number:'आपका अंक', listen:'कड़ी', share:'WhatsApp पर भेजें', again:'दूसरा प्रश्न पूछें', jap:'मंत्र का जप करें', japSub:'108 मनकों की जप माला',
  note:'यह श्रद्धा और मनन की पुरानी परंपरा है, भविष्यवाणी नहीं। सेहत, पैसे या कानून के निर्णय जानकार से पूछकर ही लें।', told:n => n + ' से मुझे यह उत्तर मिला:', too:'आप भी अपना प्रश्न मन में रखकर पूछिए:', close:'बंद करें'},
 en:{title:'A question on your mind?', intro:'Hold a question in your mind, touch a letter or a number, and get an answer. You never type the question. It stays in your mind.', secret:'You don’t type the question. It stays in your mind.',
  ready:'I have my question', three:'You have asked three questions today. By tradition no more are asked in one day. Ask the rest tomorrow.', still:'Ask anyway',
  chant:'Chant this mantra eleven times', chant2:'Touch the circle each time you finish', pass:'Go to the numbers',
  letters:'Now touch the letter that draws you', numbers:'Now touch the number that draws you', slide:'Or slide your finger and lift it where it feels right', run:n => 'Every ' + (n === 9 ? 'ninth' : 'twelfth') + ' letter is joining into a verse…', skip:'Go to the answer',
  good:'A favourable answer', wait:'An answer to pause on', mean:'What the verse means', where:'Where it is from', todo:'What to do with it', number:'Your number', listen:'Episode', share:'Send on WhatsApp', again:'Ask another question', jap:'Chant a mantra', japSub:'A mala of 108 beads',
  note:'This is an old practice of faith and reflection, not a prediction. For health, money or legal decisions, ask someone qualified.', told:n => n + ' gave me this answer:', too:'Hold a question in your mind and try it:', close:'Close'}
};
const css = document.createElement('style');
css.textContent = `
.pr{--pb:#FBEBC8;--pa:#A3241A;--pi:#4A140B;--pm:#74402F;--pt:#F2D79C;--pl:#D9B06A;--pc:#FFF7E3}
#sheet{color-scheme:light;background:var(--pb);color:var(--pi);height:100%;width:min(100%,560px);max-height:none}
@media(max-width:899px){#sheet{border-radius:0}}
@media(min-width:900px){#sheet{height:min(94%,860px)}}
#sheet .head{padding-top:calc(10px + env(safe-area-inset-top))}
#sheet .body{display:flex;flex-direction:column;padding-top:4px}
#sheet p{opacity:1;margin:0}#sheet .f:focus,#sheet:focus{outline:0}
#sheet :focus-visible{outline-color:var(--pi)}
#sheet .big{min-height:52px;padding:0 24px;border-radius:26px;background:var(--pa);color:#fff;font-size:18px;font-weight:700}
#sheet .line{min-height:52px;border-radius:26px;box-shadow:inset 0 0 0 2px var(--pa);color:var(--pa);font-size:17px;font-weight:700;padding:0 18px}
#sheet .text{color:var(--pm);font-weight:700;text-decoration:underline;text-underline-offset:3px;min-height:44px;padding:0 12px}
#sheet .step{margin:auto 0;display:flex;flex-direction:column}
.sh-ready{align-items:center;text-align:center;gap:18px;padding:12px 0 32px}
.sh-ready i{font:800 72px/1.3 "Anek Devanagari","Kohinoor Devanagari",sans-serif;color:var(--pa);font-style:normal}
.sh-ready .l{font-size:24px;font-weight:700;line-height:1.5;text-wrap:balance;max-width:19em}
.sh-ready .s{font-size:16px;line-height:1.6;color:var(--pm);max-width:26em;text-wrap:pretty}
.sh-chant{align-items:center;text-align:center;gap:14px;padding:0 0 16px}
.sh-chant .l{font-size:21px;font-weight:700}.sh-chant .s{font-size:15px;color:var(--pm)}
.beads{position:relative;width:min(100%,320px);aspect-ratio:1;touch-action:manipulation;border-radius:50%!important}
.beads svg{position:absolute;inset:0;width:100%;height:100%}
.beads circle{fill:var(--pt);transition:fill .2s}.beads circle.in{fill:var(--pa)}
.beads b{position:absolute;inset:21%;display:grid;place-content:center;gap:4px;border-radius:50%;background:var(--pc);font-size:clamp(19px,6vw,24px);font-weight:700;line-height:1.45;padding:8px;text-wrap:balance}
.beads b small{font-size:16px;font-weight:600;color:var(--pm)}
.beads:active b{background:var(--pt)}
.sh-chart{gap:12px;width:100%;max-width:470px;align-self:center}
.sh-chart .l{text-wrap:balance;font-size:21px;font-weight:700;line-height:1.4;text-align:center}
.sh-chart .s{font-size:15px;color:var(--pm);text-align:center;min-height:24px}
.sh-chart .s button{margin:-10px 0}
.sh-slots{display:grid;gap:4px;min-height:60px}
.sh-slots div{display:flex;justify-content:center;gap:3px}
.sh-slots span{flex:0 1 26px;height:28px;display:grid;place-items:center;border-radius:5px;background:var(--pt);font-size:14px;font-weight:700}
.sh-slots .in{background:var(--pa);color:#fff}
.sh-grid{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;cursor:pointer}
.sh-grid button{min-width:0;padding:0;display:grid;place-items:center;background:var(--pc);color:var(--pi);font-weight:600;line-height:1;border-radius:0;transition:background .25s,color .25s;font-variant-numeric:tabular-nums}
.sh-grid.box{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));border:2px solid var(--pa);border-radius:6px;overflow:hidden;background:var(--pl);gap:1px}
.sh-grid.box button{aspect-ratio:1;font-size:clamp(13px,3.9vw,18px)}
.sh-grid.box.many{margin:0 -10px}.sh-grid.box.many button{font-size:clamp(11px,3.3vw,16px)}
.sh-grid.box .w{font-size:clamp(10px,2.8vw,14px)}.sh-grid.box.many .w{font-size:clamp(9px,2.5vw,12px)}
.sh-grid.box.few button{font-size:clamp(17px,5vw,22px);font-weight:700}
.sh-grid.round{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px;padding:8px 0}
.sh-grid.round button{aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 2px var(--pl);font-size:clamp(20px,6vw,26px);font-weight:700}
.sh-grid.tri{position:relative;width:100%;aspect-ratio:1/.866}
.sh-grid.tri button{position:absolute;width:14.2857%;height:14.2857%;font-size:clamp(14px,4.2vw,19px);font-weight:700;clip-path:polygon(50% 4%,97% 97%,3% 97%);place-items:end center;padding-bottom:.4em;background:var(--pc)}
.sh-grid.tri .dn{clip-path:polygon(3% 3%,97% 3%,50% 96%);place-items:start center;padding:.4em 0 0;background:var(--pt)}
.sh-grid button:focus-visible{outline-offset:-3px}.sh-grid.box button:focus-visible{border-radius:0}.sh-grid.tri button:focus-visible{background:var(--pi);color:#fff}
.sh-grid .at,.sh-grid.tri .at{background:#FFC83D;color:#3A1A00}
.run .sh-grid{cursor:default}.run .sh-grid button{color:var(--pl)}
.run .sh-grid .in{background:var(--pa);color:#fff}
.run .sh-grid .first{background:#FFC83D;color:#3A1A00}
.sh-lens{position:fixed;z-index:2;width:68px;height:68px;margin:-96px 0 0 -34px;border-radius:50%;display:grid;place-items:center;background:var(--pa);color:#fff;font-size:30px;font-weight:700;pointer-events:none;box-shadow:0 6px 18px #0005}
.sh-answer{gap:16px;padding:4px 0 8px}
.sh-answer .tag{align-self:center;padding:5px 16px;border-radius:16px;font-size:15px;font-weight:700;background:#1F6B45;color:#fff}
.sh-answer.wait .tag{background:#8A4B08}
.sh-answer .v{text-align:center;font-size:clamp(22px,6.5vw,32px);font-weight:800;line-height:1.55;color:var(--pa)}
.sh-answer .v span{display:block}
.sh-answer .no{align-self:center;width:104px;height:104px;border-radius:50%;background:var(--pa);color:#fff;display:grid;place-content:center;text-align:center;font-size:46px;font-weight:800;line-height:1}
.sh-answer .no small{display:block;font-size:13px;font-weight:600;line-height:1.4}
.sh-answer .r{text-align:center;font-size:15px;color:var(--pm);line-height:1.5}
.sh-answer .f{text-align:center;font-size:20px;font-weight:700;line-height:1.5;text-wrap:balance}
.sh-answer .no~.f{font-size:clamp(23px,6.6vw,28px)}
.sh-answer h4{font-size:14px;font-weight:700;color:var(--pm);margin:0 0 2px}
.sh-answer .d{display:grid;gap:12px;font-size:17px;line-height:1.6}
.sh-ep{display:grid;grid-template-columns:56px minmax(0,1fr) 44px;gap:12px;align-items:center;text-align:left;padding:10px;border-radius:12px;background:var(--pt);color:var(--pi);width:100%}
.sh-ep img,.sh-ep i{width:56px;height:56px;border-radius:8px}.sh-ep i{display:grid;place-items:center;font-style:normal;font-size:26px;font-weight:800;background:var(--pc);color:var(--pa)}
.sh-ep small{display:block;font-size:14px;line-height:1.4}.sh-ep b{font-size:17px;font-weight:700}
.sh-ep svg{width:44px;height:44px;padding:11px;border-radius:50%;background:var(--pa);color:#fff}
.sh-do{display:flex;flex-wrap:wrap;gap:10px}.sh-do>*{flex:1 1 180px;display:grid;place-items:center;text-align:center}
.sh-answer .n{font-size:14px;line-height:1.5;color:var(--pm)}
@media(prefers-reduced-motion:no-preference){.sh-answer>*{animation:shin .5s both}.sh-answer>:nth-child(2){animation-delay:.12s}.sh-answer>:nth-child(n+3){animation-delay:.3s}
@keyframes shin{from{opacity:0;transform:translateY(10px)}}}
/* the tab */
#hub .lead{max-width:36em;margin:0 0 18px}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.card{background:var(--pb);color:var(--pi);border-radius:16px;padding:14px;text-align:left;display:flex;flex-direction:column;gap:10px;min-height:196px}
.card svg{height:84px;width:100%;color:var(--pa)}
.card b{font-size:18px;font-weight:800;line-height:1.35;display:block}.card span{font-size:15px;line-height:1.45;color:var(--pm);display:block}
.card:first-child{grid-column:1/-1;flex-direction:row;align-items:center;gap:18px;min-height:132px}.card:first-child svg{width:104px;height:104px;flex:none}.card:first-child b{font-size:23px}
.card:active{transform:scale(.985)}
#hub .n{font-size:14px;margin:18px 0 0}
@media(max-width:339px){.card b{font-size:16px}}
@media(min-width:900px){.cards{grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}.card{padding:20px;min-height:250px}.card svg{height:120px}.card:first-child{padding:26px 32px}.card:first-child svg{width:150px;height:150px}.card:first-child b{font-size:30px}.card:first-child span{font-size:18px}}`;
document.head.append(css);

const el = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text) e.textContent = text; return e; };
const WIDE = new Set(['रहिं','बस','सुज','मनि','निज','न्मु','म्हा','च्छा','न्ति','न्द्र','ब्या','शा']);
const shown = g => /^[ा-ौ]$/.test(g) ? '\u00A0' + g : String(g);            // the space keeps a lone vowel sign free of a dotted circle
const letters = s => s.replace(/[\s।॥]/g, '');
const paint = (e, p) => { e.classList.add('pr'); ['b','a','i','m','t','l','c'].forEach((k, i) => e.style.setProperty('--p' + k, p.colour[i])); };
const box = el('dialog'); box.id = 'sheet'; box.tabIndex = -1; box.setAttribute('aria-labelledby', 'shh');
const head = el('div', 'head'), title = el('h3'), x = el('button', 'ic x'), body = el('div', 'body');
title.id = 'shh'; x.innerHTML = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
head.append(title, x); box.append(head, body); document.body.append(box);
let which = '', timers = [], redraw = () => {};
const quiet = () => { timers.forEach(clearTimeout); timers = []; };
const put = s => { body.replaceChildren(s); body.scrollTop = 0; };
const told = (step, data) => track('radio shalaka', {step, which, ...data});
// how many were asked today, only on this phone: the old rule is three a day
const today = () => new Date().toDateString();
const asked = () => { const [d, n] = (localStorage.getItem('pu_asked') || '').split('|'); return d === today() ? +n : 0; };

function ready(anyway){
  quiet(); redraw = () => ready(anyway);
  const p = P[which], d = W[lang], t = p[lang], s = el('div', 'step sh-ready'), full = anyway !== true && asked() >= 3;
  s.append(el('i', '', t.big));
  if(full){ const b = el('button', 'line', d.still); b.onclick = () => ready(true); s.append(el('p', 'l', d.three), b); }
  else { const go = el('button', 'big', d.ready); go.onclick = p.mantra ? chant : chart; s.append(el('p', 'l', t.lead), el('p', 's', t.sub + ' ' + d.secret), go); }
  put(s);
}
function ring(n, r, size){                       // beads in a circle, the first at the top
  return Array.from({length:n}, (_, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return `<circle cx="${(50 + r * Math.cos(a)).toFixed(2)}" cy="${(50 + r * Math.sin(a)).toFixed(2)}" r="${size}"/>`; }).join('');
}
function chant(){
  quiet(); redraw = chant;
  const p = P[which], d = W[lang], s = el('div', 'step sh-chant'), tap = el('button', 'beads'), m = el('b', '', p.mantra), c = el('small'), pass = el('button', 'text', d.pass);
  let n = 0; m.lang = 'hi'; m.append(c); tap.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true">' + ring(11, 43, 5.4) + '</svg>'; tap.append(m);
  const say = () => c.textContent = n + ' / 11'; say();
  onTap(tap, () => {
    if(n >= 11) return;
    tap.querySelectorAll('circle')[n++].classList.add('in'); say(); if(navigator.vibrate) navigator.vibrate(12);
    if(n === 11) timers.push(setTimeout(chart, 700));
  });
  pass.onclick = chart; s.append(el('p', 'l', d.chant), tap, el('p', 's', d.chant2), pass); put(s);
}
function chart(){
  quiet(); redraw = chart;
  const p = P[which], d = W[lang], L = p.kind === 'letters', tri = p.kind === 'triangle', G = p.grid;
  const s = el('div', 'step sh-chart'), say = el('p', 'l', L ? d.letters : d.numbers), sub = el('p', 's', d.slide), slots = el('div', 'sh-slots');
  const grid = el('div', 'sh-grid ' + (tri ? 'tri' : p.round ? 'round' : 'box' + (p.cols > 15 ? ' many' : L ? '' : ' few')));
  grid.style.setProperty('--n', p.cols); slots.hidden = true; say.setAttribute('role', 'status'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', p[lang].size);
  const cells = G.map((g, i) => {
    const b = el('button', WIDE.has(g) ? 'w' : '', shown(g)); b.tabIndex = i ? -1 : 0;
    if(tri){ const r = Math.floor(Math.sqrt(i)), k = i - r * r; b.style.left = ((6 - r) / 2 + k / 2) * 100 / 7 + '%'; b.style.top = r * 100 / 7 + '%'; if(k % 2) b.className = 'dn'; }
    grid.append(b); return b;
  });
  let at = -1, lens = null, done = false;
  const over = e => { const b = document.elementFromPoint(e.clientX, e.clientY); return b ? cells.indexOf(b) : -1; };
  const mark = (i, e) => {
    if(cells[at]) cells[at].classList.remove('at');
    at = i; if(cells[at]) cells[at].classList.add('at');
    if(!e || e.pointerType === 'mouse' || i < 0){ if(lens) lens.remove(); lens = null; return; }
    if(!lens) box.append(lens = el('div', 'sh-lens'));
    lens.textContent = shown(G[i]); lens.style.left = Math.max(40, Math.min(innerWidth - 40, e.clientX)) + 'px'; lens.style.top = e.clientY + 'px';
  };
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const take = i => {
    if(done || i < 0) return; done = true; mark(-1); s.classList.add('run');
    if(!L){ cells[i].classList.add('first'); sub.textContent = '\u00A0'; timers.push(setTimeout(() => answer(G[i] - 1), still ? 300 : 1100)); return; }
    const line = i % p.every, end = () => answer(line), skip = el('button', 'text', d.skip);
    say.textContent = d.run(p.every); slots.hidden = false; skip.onclick = end; sub.replaceChildren(skip);
    const set = G.filter((_, k) => k % p.every === line), half = letters(p.answers[line].v[0]).length, rows = [el('div'), el('div')]; let n = 0;
    const tiles = set.map(t => { const c = el('span'); rows[n < half ? 0 : 1].append(c); n += t.length; return c; });
    slots.append(...rows); body.scrollTop = 0;
    for(let k = 0; k < set.length; k++) timers.push(setTimeout(() => {
      const c = (i + p.every * k) % G.length, t = Math.floor(c / p.every);
      cells[c].classList.add(k ? 'in' : 'first'); tiles[t].textContent = shown(G[c]); tiles[t].classList.add('in');
    }, still ? 0 : 350 + k * 130));
    timers.push(setTimeout(end, still ? 1200 : 350 + set.length * 130 + 1100));
  };
  grid.onpointerdown = e => { if(done || e.button) return; grid.setPointerCapture(e.pointerId); mark(over(e), e); };
  grid.onpointermove = e => { if(!done && (e.pointerType === 'mouse' || grid.hasPointerCapture(e.pointerId))) mark(over(e), e); };
  grid.onpointerup = e => { if(grid.hasPointerCapture(e.pointerId)) take(over(e)); if(lens) lens.remove(); lens = null; };
  grid.onpointercancel = grid.onpointerleave = () => { if(!done) mark(-1); };
  grid.onclick = e => { if(e.detail === 0) take(cells.indexOf(e.target)); };        // keyboard and screen readers
  grid.onkeydown = e => {
    const c = tri ? 1 : p.cols, by = {ArrowRight:1, ArrowLeft:-1, ArrowDown:c, ArrowUp:-c}[e.key], from = cells.indexOf(document.activeElement);
    if(!by || !cells[from + by]) return;
    e.preventDefault(); cells[from].tabIndex = -1; cells[from + by].tabIndex = 0; cells[from + by].focus();
  };
  s.append(say, sub, slots, grid); put(s);
}
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
function answer(i, again){
  quiet(); redraw = () => answer(i, true);
  const p = P[which], a = p.answers[i], d = W[lang], t = p[lang], s = el('div', 'step sh-answer' + (a.g ? '' : ' wait')), verse = !!a.v;
  const [fruit, mean, where, link] = verse ? a[lang] : [a[lang], '', '', t.ep], f = el('p', 'f', fruit), dl = el('div', 'd'); f.tabIndex = -1;
  s.append(el('p', 'tag', a.g ? d.good : d.wait));
  if(verse){ const v = el('p', 'v'); v.lang = 'hi'; v.append(...a.v.map(l => el('span', '', l))); s.append(v); if(lang === 'en') s.append(el('p', 'r', a.r)); }
  else { const n = el('p', 'no'); n.append(el('small', '', d.number), String(i + 1)); s.append(n); }
  s.append(f);
  for(const [h, w] of [[d.mean, mean], [d.where, where], [d.todo, a.todo && a.todo[lang]]]) if(w){ const e = el('div'); e.append(el('h4', '', h), el('p', '', w)); dl.append(e); }
  if(dl.firstChild) s.append(dl);
  const no = a.ep || (p.eps && p.eps[a.g][i % p.eps[a.g].length]), k = no ? sched.items.findIndex(it => it.no === no) : -1;
  const more = (pic, small, big, under, icon, run) => { const b = el('button', 'sh-ep'), w = el('span'); if(small) w.append(el('small', '', small)); w.append(el('b', '', big), el('small', '', under)); b.append(pic, w); b.insertAdjacentHTML('beforeend', icon); b.onclick = run; s.append(b); };
  if(k >= 0){
    const it = sched.items[k], im = el('img'); im.src = 'art/' + (KAND[it.kand] || 0) + '.svg'; im.alt = '';
    more(im, link, it.title, d.listen + ' ' + it.no + ' · ' + it.kand, '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ICON.play + '</svg>', () => { told('episode'); nav('', true); choose(k); });
  }else more(el('i', '', 'ॐ'), '', d.jap, d.japSub, ARROW, () => { told('jap'); jap.choose(p.jap); nav('jap', true); });
  const act = el('div', 'sh-do'), wa = el('a', 'big', d.share), re = el('button', 'line', d.again);
  wa.target = '_blank'; wa.rel = 'noopener'; wa.href = 'https://wa.me/?text=' + encodeURIComponent('🙏 ' + d.told(t.name) + '\n\n*' + (verse ? a.v.join('\n') + '*\n\n' + fruit : fruit + '*') + '\n\n' + d.too + '\nhttps://puraanic.com/' + which);
  wa.onclick = () => told('share'); re.onclick = ready;
  act.append(wa, re); s.append(act, el('p', 'n', d.note)); put(s);
  if(!again){ f.focus({preventScroll:true}); localStorage.setItem('pu_asked', today() + '|' + (asked() + 1)); told('answer', {good: !!a.g}); const n = punya.did('ask'); if(n) act.before(el('p', 'punya-got', punya.got(n))); }
}
function open(key){
  if(box.open && which === key) return;
  if(!box.open) document.querySelectorAll('dialog[open]').forEach(o => o.close());
  which = key; paint(box, P[key]); title.textContent = P[key][lang].name;
  ready(); if(!box.open) box.showModal(); box.focus(); told('open');
}
const lens0 = () => document.querySelectorAll('.sh-lens').forEach(e => e.remove());
function shut(){ if(box.open) box.close(); }
box.addEventListener('close', () => { quiet(); lens0(); if(P[location.hash.slice(1)]) back('prashnavali'); });
x.onclick = shut; box.addEventListener('click', e => { if(e.target === box) shut(); });

/* the tab itself: each card shows the real shape of its chart */
function shape(p){
  if(p.kind === 'triangle'){
    let out = '';
    for(let r = 0; r < 7; r++) for(let k = 0; k <= 2 * r; k++){ const x = 50 + (k - r - 1) * 7, y = 4 + r * 13; out += `<path opacity="${k % 2 ? .35 : 1}" d="${k % 2 ? `M${x+1} ${y+.6}h12l-6 11.200z` : `M${x+7} ${y+1}l6 11.200h-12z`}"/>`; }
    return out;
  }
  if(p.round) return p.grid.map((_, i) => `<circle cx="${10 + i % 5 * 20}" cy="${22 + Math.floor(i / 5) * 28}" r="8.500" opacity="${i % 2 ? .4 : 1}"/>`).join('');
  const n = p.kind === 'numbers' ? 8 : p.every, w = 92 / n, seed = p.kind === 'numbers' ? (r, c) => (r + c) % 2 : (r, c) => (c * 2 + r * 3) % n < n / 3;
  let out = ''; for(let r = 0; r < n; r++) for(let c = 0; c < n; c++) out += `<rect x="${(4 + c * w).toFixed(1)}" y="${(4 + r * w).toFixed(1)}" width="${(w - 1.2).toFixed(1)}" height="${(w - 1.2).toFixed(1)}" rx="1" opacity="${seed(r, c) ? 1 : .32}"/>`;
  return out;
}
function draw(){                                 // also called when the language changes
  const d = W[lang], hub = $('hub'), cards = el('div', 'cards');
  for(const key in P){
    const p = P[key], t = p[lang], c = el('button', 'card'), w = el('div'); paint(c, p);
    c.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${shape(p)}</svg>`; w.append(el('b', '', t.name), el('span', '', t.how), el('span', '', t.size)); c.append(w);
    c.onclick = () => nav(key); cards.append(c);
  }
  hub.replaceChildren(el('h2', 'vh', d.title), el('p', 'lead', d.intro), cards, el('p', 'n', d.note));
  x.setAttribute('aria-label', d.close);
  if(which){ title.textContent = P[which][lang].name; if(box.open) redraw(); }
}
return {P, open, shut, draw, ring};
})();
