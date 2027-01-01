/* Punya: points for listening and for the activities. Kept only on this phone, nothing is sent.
   It may never disturb the radio: no sound, no buzz, no pop-up. The player only tells it how long it has played (onSound),
   and a fault in here cannot reach the player. The numbers wait quietly in the header and in the पुण्य tab. */
const punya = (() => {
const GIVE = {jap:11, ask:5, vow:21}, ASKS = 3, GOAL = {listen:15, jap:1, ask:1}, LAMP = 11;     // a day's lamp is lit at 11 points
const LEVELS = [[0,'श्रोता','Listener'],[51,'जिज्ञासु','Seeker'],[251,'भक्त','Devotee'],[1100,'साधक','Sadhak'],[2100,'उपासक','Upasak'],[5100,'तपस्वी','Tapasvi'],[11000,'मुनि','Muni'],[21000,'महर्षि','Maharshi']];
const W = {hi:{title:'पुण्य', points:'पुण्य', open:n => n + ' पुण्य, खोलें', next:(n, l) => l + ' बनने में ' + n + ' पुण्य और', top:'आप सबसे ऊँचे पद पर हैं 🙏',
  week:'सात दिन के दीप', lamp:'जिस दिन 11 पुण्य होते हैं, उस दिन का दीप जलता है।', row:n => n + ' दिन से लगातार', lit:'दीप जला', unlit:'दीप नहीं जला', days:['र','सो','मं','बु','गु','शु','श'],
  today:'आज का संकल्प', bonus:'तीनों पूरे होने पर 21 पुण्य और', kept:'आज का संकल्प पूरा हुआ 🙏', listen:'रामायण सुनिए', jap:'जप माला कीजिए', ask:'प्रश्नावली पूछिए', min:'मिनट', mala:'माला', q:'प्रश्न',
  listen2:'हर मिनट 1 पुण्य', jap2:'हर माला 11 पुण्य', ask2:'हर उत्तर 5 पुण्य, दिन में 3 तक', share:'WhatsApp पर भेजें', got:n => '+' + n + ' पुण्य',
  told:(n, l) => '🙏 राम राम! पुराणिक पर रामायण सुनते हुए मेरे ' + n + ' पुण्य हुए। मैं अब “' + l + '” हूँ। आप भी सुनिए:',
  note:'ये अंक बस रोज़ की साधना याद दिलाते हैं, सच्चा पुण्य तो भाव से है। सब कुछ केवल इसी फ़ोन में रहता है।'},
 en:{title:'Punya', points:'punya', open:n => n + ' punya, open', next:(n, l) => n + ' more punya to become ' + l, top:'You have reached the highest level 🙏',
  week:'Seven days of lamps', lamp:'A day’s lamp is lit once you earn 11 punya in it.', row:n => n + (n === 1 ? ' day' : ' days') + ' in a row', lit:'lamp lit', unlit:'lamp not lit', days:['S','M','T','W','T','F','S'],
  today:'Today’s sankalp', bonus:'Complete all three for 21 more punya', kept:'Today’s sankalp is complete 🙏', listen:'Listen to the Ramayan', jap:'Do a jap mala', ask:'Ask a Prashnavali', min:'min', mala:'mala', q:'question',
  listen2:'1 punya for every minute', jap2:'11 punya for every mala', ask2:'5 punya for every answer, up to 3 a day', share:'Share on WhatsApp', got:n => '+' + n + ' punya',
  told:(n, l) => '🙏 Ram Ram! I have earned ' + n + ' punya listening to the Ramayan on Puraanic, and I am now a “' + l + '”. Listen too:',
  note:'These points are only a reminder for daily practice; true punya lies in devotion. Everything stays on this phone.'}};
const iso = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const el = (t, c, x) => { const e = document.createElement(t); if(c) e.className = c; if(x !== undefined) e.textContent = x; return e; };
const FLAME = 'M12 2c2.600 3.200 4 5.300 4 7.400a4 4 0 0 1-8 0C8 7.300 9.400 5.200 12 2z', BOWL = 'M2.500 14.500h19c-.6 4-4.300 6.500-9.500 6.500s-8.900-2.500-9.500-6.500z';
const diya = () => '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fl" d="' + FLAME + '"/><path class="bw" d="' + BOWL + '"/></svg>';
const num = n => Math.floor(n).toLocaleString('en-IN');
let s;
function read(){                                 // always from storage, as the site may be open in two tabs
  let x = null; try{ x = JSON.parse(localStorage.getItem('pu_punya')); }catch(_){}
  if(x && x.days) return s = x;
  let old = 0; try{ old = JSON.parse(localStorage.getItem('pu_jap')).all || 0; }catch(_){}
  return s = {total: old * GIVE.jap, days:{}};   // malas done before there were points count too
}
const day = n => s.days[iso(n)] || {p:0, listen:0, jap:0, ask:0};
function write(){
  const keep = Object.keys(s.days).sort().slice(-400); s.days = Object.fromEntries(keep.map(k => [k, s.days[k]]));
  try{ localStorage.setItem('pu_punya', JSON.stringify(s)); }catch(_){}
}
function give(kind, n, points){                  // returns the points given
  read(); const d = s.days[iso(0)] = {...day(0)};
  d[kind] += n;
  if(!d.vow && Object.keys(GOAL).every(k => d[k] >= GOAL[k])){ d.vow = 1; points += GIVE.vow; }
  d.p += points; s.total += points; write(); show(); return points;
}
/* listening: whole minutes of sound. The seconds in between wait here, and are kept every few seconds and on leaving. */
let part = 0, kept = 0; try{ part = kept = +localStorage.getItem('pu_part') || 0; }catch(_){}
function heard(min){ part += min; if(part >= 1){ const n = Math.floor(part); part -= n; give('listen', n, n); } if(Math.abs(part - kept) > .05) rest(); }
function rest(){ if(part === kept) return; kept = part; try{ localStorage.setItem('pu_part', part.toFixed(3)); }catch(_){} }
function did(kind){                              // a finished mala, or an answer from a Prashnavali
  try{ read(); return give(kind, 1, kind === 'ask' && day(0).ask >= ASKS ? 0 : GIVE[kind]); }catch(_){ return 0; }
}
const level = () => { let i = 0; while(LEVELS[i + 1] && s.total >= LEVELS[i + 1][0]) i++; return i; };
function row(){ let n = 0, i = day(0).p >= LAMP ? 0 : 1; while(day(i++).p >= LAMP) n++; return n; }

let at = null;                                   // the parts of the page whose numbers change
const pill = $('punya'), box = $('punyam');
function draw(){                                 // the page is built once for each language
  const d = W[lang]; at = {};
  const hero = el('div', 'hero'), big = el('div', 'big-diya'), bar = el('div', 'track'), wa = el('a', 'big'), lamps = el('div', 'lamps'), todo = el('div', 'todo');
  big.innerHTML = diya(); at.total = el('b', 'total'); at.level = el('p', 'level'); at.next = el('p', 'next'); at.bar = el('i'); bar.append(at.bar);
  const sum = el('p', 'sum'); sum.append(at.total, ' ', el('span', '', d.points));
  wa.target = '_blank'; wa.rel = 'noopener'; wa.textContent = d.share; at.wa = wa;
  hero.append(big, sum, at.level, bar, at.next, wa);
  at.lamps = Array.from({length:7}, () => { const e = el('div'); e.innerHTML = diya(); e.append(el('small')); e.setAttribute('role', 'img'); lamps.append(e); return e; });
  at.row = el('span');
  const h1 = el('h3', '', d.week), h2 = el('h3', '', d.today); h1.append(at.row); at.vow = el('p', 'vow');
  at.todo = [['listen', d.listen, d.listen2, d.min, ''], ['jap', d.jap, d.jap2, d.mala, 'jap'], ['ask', d.ask, d.ask2, d.q, 'prashnavali']].map(([k, name, how, unit, to]) => {
    const b = el('button'), w = el('span'), c = el('em'), t = el('div', 'track'), f = el('i'); t.append(f);
    w.append(el('b', '', name), el('small', '', how)); b.append(w, c, t); b.onclick = () => nav(to, true); todo.append(b);
    return {k, b, c, f, unit};
  });
  const side = el('div', 'rest'); side.append(h2, todo, at.vow, h1, lamps, el('p', 'n', d.lamp));
  const both = el('div', 'two'); both.append(hero, side);
  box.replaceChildren(el('h2', 'vh', d.title), both, el('p', 'n end', d.note)); read(); show();
}
function show(){                                 // only numbers and widths change, so nothing jumps or loses its place
  const d = W[lang], t = num(s.total);
  pill.lastElementChild.textContent = t; pill.setAttribute('aria-label', d.open(t));
  if(!at) return;
  const i = level(), now = LEVELS[i], up = LEVELS[i + 1], name = l => l[lang === 'hi' ? 1 : 2], td = day(0);
  at.total.textContent = t; at.level.textContent = name(now);
  at.next.textContent = up ? d.next(num(up[0] - s.total), name(up)) : d.top; at.bar.style.width = up ? (s.total - now[0]) / (up[0] - now[0]) * 100 + '%' : '100%';
  at.wa.href = 'https://wa.me/?text=' + encodeURIComponent(d.told(t, name(now)) + '\nhttps://puraanic.com');
  at.lamps.forEach((e, k) => {
    const n = 6 - k, lit = day(n).p >= LAMP, wd = new Date(iso(n) + 'T12:00').getDay();
    e.className = (lit ? 'lit' : '') + (n ? '' : ' now'); e.lastElementChild.textContent = d.days[wd]; e.setAttribute('aria-label', iso(n) + ': ' + (lit ? d.lit : d.unlit));
  });
  const r = row(); at.row.textContent = r ? d.row(r) : '';
  for(const x of at.todo){
    const n = td[x.k], g = GOAL[x.k], ok = n >= g;
    x.b.classList.toggle('ok', ok); x.c.textContent = (ok ? '✓ ' + n : n + '/' + g) + ' ' + x.unit; x.f.style.width = Math.min(1, n / g) * 100 + '%';
  }
  at.vow.textContent = td.vow ? d.kept : d.bonus;
}
pill.onclick = () => nav('punya');
onSound = m => { try{ heard(m); }catch(_){} };
addEventListener('pagehide', rest);
addEventListener('storage', e => { if(e.key === 'pu_punya'){ read(); show(); } });
return {draw, did, fresh(){ read(); show(); }, got: n => W[lang].got(n)};
})();
