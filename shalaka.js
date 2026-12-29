/* श्रीराम शलाका प्रश्नावली: a sheet over the player, so the radio keeps playing. Opened with the button in the header or
   puraanic.com/ramshalaka. The chart has 225 letters; from any letter, every ninth one (going round to the top at the end)
   spells one of nine lines of the Ramcharitmanas. The question itself is never asked for, stored or sent. */
(() => {
const GRID = `सु प्र उ बि हो मु ग ब सु नु बि घ धि इ द र रु फ सि सि रहिं बस हि मं ल न ल य न अं सुज सो ग सु कु म स ग त न इ ल धा बे नो
त्य र न कु जो म रि र र अ की हो सं रा य पु सु थ सी जे इ ग म सं क रे हो स स नि त र त र स हुँ ह ब ब प चि स हिं स तु
म का ा र र म मि मी म्हा ा जा हू हीं ा ा ता रा रे री हृ का फ खा जू ई र रा पू द ल नि को जो गो न मु जि यँ ने मनि क ज प स ल
हि रा मि स रि ग द न्मु ख म खि जि म त जं सिं ख नु न को मि निज र्क ग धु ध सु का स र गु ब म अ रि नि म ल ा न ढ़ ती न क भ
ना पु व अ ा र ल ा ए तु र न नु वै थ सि हुँ सु म्ह रा र स स र त न ख ा ज ा र ा ा ला धी ा री ा हू हीं खा जू ई रा रे`.trim().split(/\s+/);
// In the order of the first nine letters. good: the traditional reading. ep: the episode of this Ramayan with the same scene or thought.
const ANSWERS = [
 {good:1, v:['सुनु सिय सत्य असीस हमारी।','पूजिहि मन कामना तुम्हारी॥'], ep:'76',
  hi:['प्रश्न उत्तम है, कार्य सिद्ध होगा।','हे सीता, हमारा सच्चा आशीर्वाद सुनो, तुम्हारे मन की कामना पूरी होगी।','बालकाण्ड। सीता जी मन की बात कहे बिना गौरी माता को पूजती हैं, और माता यह आशीर्वाद देती हैं।','सीता जी की वही कामना यहाँ पूरी होती है'],
  en:['A good question. The work will succeed.','Listen, Sita, our blessing is true: the wish of your heart will be fulfilled.','Bal Kand. Sita worships Mother Gauri without speaking her wish aloud, and the Mother gives her this blessing.','Sita’s wish comes true here'], r:'Sunu Siya satya asīs hamārī, pūjihi man kāmnā tumhārī'},
 {good:1, v:['प्रबिसि नगर कीजे सब काजा।','हृदयँ राखि कोसलपुर राजा॥'], ep:'424',
  hi:['भगवान का स्मरण करके कार्य आरंभ करो, सफलता मिलेगी।','अयोध्या के राजा श्रीराम को हृदय में रखकर नगर में जाओ और अपने सब काम करो।','सुन्दरकाण्ड। हनुमान जी लंका के द्वार पर हैं, और लंकिनी उन्हें यह कहकर भीतर जाने देती है।','लंकिनी यही बात यहाँ हनुमान जी से कहती है'],
  en:['Remember the Lord and begin. You will succeed.','Keep Shri Ram, king of Ayodhya, in your heart; enter the city and do all your work.','Sundar Kand. Hanuman stands at the gate of Lanka, and Lankini lets him in with these words.','Lankini says this to Hanuman here'], r:'Prabisi nagar kīje sab kājā, hṛdaya rākhi Kosalpur rājā'},
 {good:0, v:['उघरहिं अंत न होइ निबाहू।','कालनेमि जिमि रावन राहू॥'], ep:'283',
  hi:['इस कार्य में भलाई नहीं दिखती, सफलता में संदेह है।','कपट अंत में खुल ही जाता है, निभता नहीं, जैसे कालनेमि, रावण और राहु का खुल गया।','बालकाण्ड का आरंभ। तुलसीदास जी उन लोगों की बात करते हैं जो साधु का वेश पहनकर ठगते हैं।','रावण साधु के वेश में यहाँ आता है'],
  en:['This work does not look right. Success is doubtful.','Deceit is laid bare in the end and cannot last, as with Kalnemi, Ravan and Rahu.','The opening of Bal Kand. Tulsidas speaks of cheats who dress as holy men.','Ravan comes dressed as a holy man here'], r:'Ugharahiṁ ant na hoi nibāhū, Kālnemi jimi Rāvan Rāhū'},
 {good:0, v:['बिधि बस सुजन कुसंगत परहीं।','फनि मनि सम निज गुन अनुसरहीं॥'], ep:'545',
  hi:['खोटे लोगों का संग छोड़ दो। कार्य पूरा होने में संदेह है।','भाग्य से सज्जन बुरी संगत में पड़ भी जाएँ, तो साँप की मणि की तरह अपने गुण नहीं छोड़ते।','बालकाण्ड का आरंभ। तुलसीदास जी अच्छी संगत की महिमा बता रहे हैं।','विभीषण बुरी संगत यहाँ छोड़ते हैं'],
  en:['Leave bad company. It is doubtful that the work will be completed.','Even if fate puts good people in bad company, they keep their own virtue, like the jewel on a serpent’s head.','The opening of Bal Kand. Tulsidas praises the company of good people.','Vibhishan leaves bad company here'], r:'Bidhi bas sujan kusangat parahīṁ, phani mani sam nij gun anusarahīṁ'},
 {good:0, v:['होइहि सोइ जो राम रचि राखा।','को करि तर्क बढ़ावै साखा॥'], ep:'107',
  hi:['कार्य होने में संदेह है, इसे भगवान पर छोड़ देना अच्छा है।','होगा वही जो श्रीराम ने रच रखा है। तर्क करके बात को कौन बढ़ाए?','बालकाण्ड। सती जी श्रीराम की परीक्षा लेने जाती हैं, तब शिव जी यह सोचकर हरिनाम जपने लगते हैं।','दैव के आगे श्रीराम का धीरज यहाँ सुनिए'],
  en:['The outcome is doubtful. It is best left to the Lord.','Only what Shri Ram has willed will happen. Why stretch it out with argument?','Bal Kand. As Sati goes to test Shri Ram, Shiv thinks this and begins to chant the Lord’s name.','Hear Shri Ram’s calm before fate here'], r:'Hoihi soi jo Rām rachi rākhā, ko kari tark baṛhāvai sākhā'},
 {good:1, v:['मुद मंगलमय संत समाजू।','जो जग जंगम तीरथराजू॥'], ep:'148',
  hi:['प्रश्न उत्तम है, कार्य सिद्ध होगा।','संतों का समाज आनंद और मंगल से भरा है, जैसे संसार में चलता फिरता तीर्थराज प्रयाग।','बालकाण्ड। तुलसीदास जी संतों की संगत को प्रयाग जैसा तीर्थ बताते हैं।','प्रयाग में ऋषि भरद्वाज का आश्रम यहाँ देखिए'],
  en:['A good question. The work will succeed.','The company of saints is full of joy and blessing, a Prayag that walks through the world.','Bal Kand. Tulsidas compares the company of saints to the holy place Prayag.','Visit sage Bharadwaj’s ashram at Prayag here'], r:'Mud mangalmay sant samājū, jo jag jangam tīrath rājū'},
 {good:1, v:['गरल सुधा रिपु करहिं मिताई।','गोपद सिंधु अनल सितलाई॥'], ep:'424',
  hi:['प्रश्न बहुत श्रेष्ठ है, कार्य सफल होगा।','उसके लिए विष अमृत बन जाता है, शत्रु मित्र हो जाते हैं, समुद्र गाय के खुर जितना रह जाता है और आग ठंडी हो जाती है।','सुन्दरकाण्ड। हनुमान जी के लंका में जाते समय की चौपाई। यह उसके लिए है जिसके हृदय में श्रीराम हैं।','हनुमान जी का लंका में प्रवेश यहाँ सुनिए'],
  en:['An excellent question. The work will succeed.','For him poison turns to nectar, enemies become friends, the ocean shrinks to a hoofprint and fire grows cool.','Sundar Kand, as Hanuman enters Lanka. It speaks of one who keeps Shri Ram in the heart.','Hear Hanuman enter Lanka here'], r:'Garal sudhā ripu karahiṁ mitāī, gopad sindhu anal sitalāī'},
 {good:0, v:['बरुन कुबेर सुरेस समीरा।','रन सन्मुख धरि काहुँ न धीरा॥'], ep:'700',
  hi:['कार्य पूरा होने में संदेह है।','वरुण, कुबेर, इंद्र और वायु, कोई भी युद्ध में तुम्हारे सामने धीरज न रख सका।','लंकाकाण्ड। रावण की मृत्यु पर मंदोदरी विलाप करती हैं: इतना बल था, फिर भी अहंकार ने सब छीन लिया।','मंदोदरी का विलाप यहाँ सुनिए'],
  en:['It is doubtful that the work will be completed.','Not Varun, Kuber, Indra or Vayu could stand firm before you in battle.','Lanka Kand. Mandodari mourns Ravan: he had such strength, yet pride took everything.','Hear Mandodari’s lament here'], r:'Barun Kuber Sures Samīrā, ran sanmukh dhari kāhu na dhīrā'},
 {good:1, v:['सुफल मनोरथ होहुँ तुम्हारे।','रामु लखनु सुनि भए सुखारे॥'], ep:'33',
  hi:['प्रश्न बहुत उत्तम है, कार्य सिद्ध होगा।','“तुम्हारे मनोरथ सफल हों।” यह सुनकर राम और लक्ष्मण सुखी हुए।','बालकाण्ड। राम और लक्ष्मण पूजा के फूल लाते हैं, और गुरु विश्वामित्र उन्हें यह आशीर्वाद देते हैं।','गुरु विश्वामित्र के साथ राम और लक्ष्मण को यहाँ सुनिए'],
  en:['A very good question. The work will succeed.','“May your wishes come true.” Hearing this, Ram and Lakshman were glad.','Bal Kand. Ram and Lakshman bring flowers for worship, and their guru Vishwamitra gives this blessing.','Hear Ram and Lakshman with their guru Vishwamitra here'], r:'Suphal manorath hohu tumhāre, Rāmu Lakhanu suni bhae sukhāre'}
];
const W = {
 hi:{name:'श्रीराम शलाका',ask:'मन में कोई प्रश्न है?',askBtn:'श्रीराम शलाका से पूछिए',lead:'आँखें बंद कीजिए, श्रीराम को याद कीजिए और अपना एक प्रश्न मन में रखिए।',
  sub:'उत्तर रामचरितमानस की नौ चौपाइयों में से एक में मिलेगा। प्रश्न लिखना नहीं है, वह केवल आपके मन में रहेगा।',ready:'प्रश्न मन में रख लिया',
  pick:'अब जिस अक्षर पर मन रुके, उसे छुइए',pick2:'या उँगली फिराइए और जहाँ मन कहे वहाँ उठा लीजिए',run:'हर नौवाँ अक्षर जुड़कर चौपाई बन रही है…',skip:'सीधे उत्तर देखें',
  good:'शुभ उत्तर',wait:'ठहरकर सोचने का उत्तर',mean:'चौपाई का अर्थ',where:'यह कब कही गई',listen:'कड़ी',play:'सुनें',share:'WhatsApp पर भेजें',again:'दूसरा प्रश्न पूछें',
  note:'यह श्रद्धा और मनन की पुरानी परंपरा है, भविष्यवाणी नहीं। सेहत, पैसे या कानून के निर्णय जानकार से पूछकर ही लें।',
  told:'श्रीराम शलाका से मुझे यह चौपाई मिली:',too:'आप भी अपना प्रश्न मन में रखकर पूछिए:',close:'बंद करें',grid:'225 अक्षरों की प्रश्नावली'},
 en:{name:'Shri Ram Shalaka',ask:'A question on your mind?',askBtn:'Ask Shri Ram Shalaka',lead:'Close your eyes, remember Shri Ram, and hold one question in your mind.',
  sub:'The answer comes as one of nine verses of the Ramcharitmanas. You don’t type the question. It stays in your mind.',ready:'I have my question',
  pick:'Now touch the letter that draws you',pick2:'Or slide your finger and lift it where it feels right',run:'Every ninth letter is joining into a verse…',skip:'Go to the answer',
  good:'A favourable answer',wait:'An answer to pause on',mean:'What the verse means',where:'Where it is from',listen:'Episode',play:'Play',share:'Send on WhatsApp',again:'Ask another question',
  note:'This is an old practice of faith and reflection, not a prediction. For health, money or legal decisions, ask someone qualified.',
  told:'Shri Ram Shalaka gave me this verse:',too:'Hold a question in your mind and try it:',close:'Close',grid:'Chart of 225 letters'}
};
const css = document.createElement('style');
css.textContent = `
#ask{order:9;width:100%;min-height:44px;display:flex;align-items:center;gap:10px;padding:0 14px;margin:2px 0 6px;border-radius:12px;background:#FFE7B0;color:#5A160C;font-size:15px;font-weight:600;text-align:left}
#ask b{font-weight:800;margin-left:auto;white-space:nowrap}#ask svg{width:16px;height:16px;flex:none}
#ask span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
header{flex-wrap:wrap}
@media(min-width:900px){#ask{order:0;width:auto;padding:0 18px;margin:0}#ask b{margin-left:0}}
@media(max-width:359px){#ask span{display:none}#ask b{margin:0 auto 0 0}}
@media(max-height:560px) and (max-width:899px){.playing #ask{display:none}}
#shalaka{color-scheme:light;background:#FBEBC8;color:#4A140B;height:100%;width:min(100%,560px);max-height:none}
@media(max-width:899px){#shalaka{border-radius:0}}
@media(min-width:900px){#shalaka{height:min(94%,860px)}}
#shalaka .head{padding-top:calc(10px + env(safe-area-inset-top))}
#shalaka .body{display:flex;flex-direction:column;padding-top:4px}
#shalaka p{opacity:1;margin:0}#shalaka .f:focus{outline:0}#shalaka:focus{outline:0}
#shalaka :focus-visible{outline-color:#B3261E}
#shalaka .big{min-height:52px;padding:0 24px;border-radius:26px;background:#A3241A;color:#fff;font-size:18px;font-weight:700}
#shalaka .step{margin:auto 0;display:flex;flex-direction:column}
.sh-ready{align-items:center;text-align:center;gap:18px;padding:12px 0 32px}
.sh-ready i{font:800 72px/1.3 "Anek Devanagari","Kohinoor Devanagari",sans-serif;color:#A3241A;font-style:normal}
.sh-ready .l{font-size:24px;font-weight:700;line-height:1.5;text-wrap:balance;max-width:19em}
.sh-ready .s{font-size:16px;line-height:1.6;color:#74402F;max-width:26em;text-wrap:pretty}
.sh-chart{gap:12px;width:100%;max-width:470px;align-self:center}
.sh-chart .l{font-size:21px;font-weight:700;line-height:1.4;text-align:center}
.sh-chart .s{font-size:15px;color:#74402F;text-align:center;min-height:24px}
.sh-chart .s button{color:inherit;font:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px;min-height:44px;margin:-10px 0;padding:0 12px}
.sh-slots{display:grid;gap:4px;min-height:60px}
.sh-slots div{display:flex;justify-content:center;gap:3px}
.sh-slots span{flex:0 1 26px;height:28px;display:grid;place-items:center;border-radius:5px;background:#EBCF93;font-size:14px;font-weight:700}
.sh-slots .in{background:#A3241A;color:#fff}
.sh-grid{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));border:2px solid #A3241A;border-radius:6px;overflow:hidden;background:#D9B06A;gap:1px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:pointer}
.sh-grid button{aspect-ratio:1;min-width:0;padding:0;display:grid;place-items:center;background:#FFF7E3;color:#4A140B;font-size:clamp(13px,3.9vw,18px);font-weight:600;line-height:1;border-radius:0;transition:background .25s,color .25s}
.sh-grid .w{font-size:clamp(10px,2.8vw,14px)}
.sh-grid button:focus-visible{outline-offset:-3px;border-radius:0}
.sh-grid .at{background:#FFC83D}
.run .sh-grid{cursor:default}
.run .sh-grid button{color:#B79A6C}
.run .sh-grid .in{background:#A3241A;color:#fff}
.run .sh-grid .first{background:#FFC83D;color:#4A140B}
.sh-lens{position:fixed;z-index:2;width:68px;height:68px;margin:-96px 0 0 -34px;border-radius:50%;display:grid;place-items:center;background:#A3241A;color:#fff;font-size:30px;font-weight:700;pointer-events:none;box-shadow:0 6px 18px #4a140b55}
.sh-answer{gap:16px;padding:4px 0 8px}
.sh-answer .tag{align-self:center;padding:5px 16px;border-radius:16px;font-size:15px;font-weight:700;background:#1F6B45;color:#fff}
.sh-answer.wait .tag{background:#8A4B08}
.sh-answer .v{text-align:center;font-size:clamp(22px,6.5vw,32px);font-weight:800;line-height:1.55;color:#A3241A}
.sh-answer .v span{display:block}
.sh-answer .r{text-align:center;font-size:15px;color:#74402F;line-height:1.5}
.sh-answer .f{text-align:center;font-size:20px;font-weight:700;line-height:1.5;text-wrap:balance}
.sh-answer h4{font-size:14px;font-weight:700;color:#8A3A22;margin:0 0 2px}
.sh-answer .d{display:grid;gap:12px;font-size:17px;line-height:1.6}
.sh-ep{display:grid;grid-template-columns:56px minmax(0,1fr) 44px;gap:12px;align-items:center;text-align:left;padding:10px;border-radius:12px;background:#F2D79C;color:#4A140B;width:100%}
.sh-ep img{width:56px;height:56px;border-radius:8px}.sh-ep small{display:block;font-size:14px;line-height:1.4}.sh-ep b{font-size:17px;font-weight:700}
.sh-ep svg{width:44px;height:44px;padding:11px;border-radius:50%;background:#A3241A;color:#fff}
.sh-do{display:flex;flex-wrap:wrap;gap:10px}.sh-do>*{flex:1 1 180px;display:grid;place-items:center;text-decoration:none;text-align:center}
#shalaka .line{min-height:52px;border-radius:26px;box-shadow:inset 0 0 0 2px #A3241A;color:#A3241A;font-size:17px;font-weight:700;padding:0 18px}
.sh-answer .n{font-size:14px;line-height:1.5;color:#74402F}
@media(prefers-reduced-motion:no-preference){.sh-answer>*{animation:shin .5s both}.sh-answer>:nth-child(2){animation-delay:.12s}.sh-answer>:nth-child(n+3){animation-delay:.3s}
@keyframes shin{from{opacity:0;transform:translateY(10px)}}}`;
document.head.append(css);

const el = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text) e.textContent = text; return e; };
const WIDE = new Set(['रहिं','बस','सुज','मनि','निज','न्मु','म्हा']), shown = g => g === 'ा' ? '\u00A0ा' : g;      // the space keeps the lone vowel sign free of a dotted circle
const letters = s => s.replace(/[\s।॥]/g, '');
const ask = el('button'); ask.id = 'ask';
document.querySelector('header').append(ask);
document.querySelector('header').insertBefore(ask, $('golive'));
const box = el('dialog'); box.id = 'shalaka'; box.tabIndex = -1; box.setAttribute('aria-labelledby', 'shh');
const head = el('div', 'head'), title = el('h3'), x = el('button', 'ic x'), body = el('div', 'body');
title.id = 'shh'; x.innerHTML = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
head.append(title, x); box.append(head, body); document.body.append(box);
let step = 'ready', got = -1, timers = [], pushed = false;
const quiet = () => { timers.forEach(clearTimeout); timers = []; };

function ready(){
  quiet(); step = 'ready';
  const d = W[lang], s = el('div', 'step sh-ready'), go = el('button', 'big', d.ready);
  go.onclick = chart;
  s.append(el('i', '', 'राम'), el('p', 'l', d.lead), el('p', 's', d.sub), go);
  body.replaceChildren(s); body.scrollTop = 0;
}
function chart(){
  quiet(); step = 'chart';
  const d = W[lang], s = el('div', 'step sh-chart'), say = el('p', 'l', d.pick), sub = el('p', 's', d.pick2), slots = el('div', 'sh-slots'), grid = el('div', 'sh-grid');
  slots.hidden = true; say.setAttribute('role', 'status'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', d.grid);
  const cells = GRID.map((g, i) => { const b = el('button', WIDE.has(g) ? 'w' : '', shown(g)); b.tabIndex = i ? -1 : 0; grid.append(b); return b; });
  let at = -1, lens = null, done = false;
  const over = e => { const b = document.elementFromPoint(e.clientX, e.clientY); return b ? cells.indexOf(b) : -1; };
  const mark = (i, e) => {
    if(cells[at]) cells[at].classList.remove('at');
    at = i; if(cells[at]) cells[at].classList.add('at');
    if(!e || e.pointerType === 'mouse' || i < 0){ if(lens) lens.remove(); lens = null; return; }
    if(!lens) box.append(lens = el('div', 'sh-lens'));
    lens.textContent = shown(GRID[i]); lens.style.left = Math.max(40, Math.min(innerWidth - 40, e.clientX)) + 'px'; lens.style.top = e.clientY + 'px';
  };
  const take = i => {
    if(done || i < 0) return; done = true; mark(-1);
    s.classList.add('run'); say.textContent = d.run; slots.hidden = false;
    const skip = el('button', '', d.skip); skip.onclick = () => answer(i % 9); sub.replaceChildren(skip);
    const line = i % 9, set = GRID.filter((_, k) => k % 9 === line), half = letters(ANSWERS[line].v[0]).length;
    const rows = [el('div'), el('div')]; let n = 0;
    const tiles = set.map(t => { const p = el('span'); rows[n < half ? 0 : 1].append(p); n += t.length; return p; });
    slots.append(...rows); body.scrollTop = 0;
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    for(let k = 0; k < 25; k++) timers.push(setTimeout(() => {
      const c = (i + 9 * k) % 225, t = Math.floor(c / 9);
      cells[c].classList.add(k ? 'in' : 'first'); tiles[t].textContent = shown(GRID[c]); tiles[t].classList.add('in');
    }, still ? 0 : 350 + k * 130));
    timers.push(setTimeout(() => answer(line), still ? 1200 : 350 + 25 * 130 + 1100));
  };
  grid.onpointerdown = e => { if(done || e.button) return; grid.setPointerCapture(e.pointerId); mark(over(e), e); };
  grid.onpointermove = e => { if(!done && (e.pointerType === 'mouse' || grid.hasPointerCapture(e.pointerId))) mark(over(e), e); };
  grid.onpointerup = e => { if(grid.hasPointerCapture(e.pointerId)) take(over(e)); if(lens) lens.remove(); lens = null; };
  grid.onpointercancel = grid.onpointerleave = () => { if(!done) mark(-1); };
  grid.onclick = e => { if(e.detail === 0) take(cells.indexOf(e.target)); };        // keyboard and screen readers
  grid.onkeydown = e => {
    const by = {ArrowRight:1, ArrowLeft:-1, ArrowDown:15, ArrowUp:-15}[e.key], from = cells.indexOf(document.activeElement);
    if(!by || !cells[from + by]) return;
    e.preventDefault(); cells[from].tabIndex = -1; cells[from + by].tabIndex = 0; cells[from + by].focus();
  };
  s.append(say, sub, slots, grid); body.replaceChildren(s); body.scrollTop = 0;
}
function answer(line, again){
  quiet(); step = 'answer'; got = line;
  const a = ANSWERS[line], d = W[lang], [fruit, mean, where, link] = a[lang], s = el('div', 'step sh-answer' + (a.good ? '' : ' wait'));
  const v = el('p', 'v'); v.lang = 'hi'; v.append(...a.v.map(t => el('span', '', t)));
  const dl = el('div', 'd');
  for(const [h, t] of [[d.mean, mean], [d.where, where]]){ const p = el('div'); p.append(el('h4', '', h), el('p', '', t)); dl.append(p); }
  const f = el('p', 'f', fruit); f.tabIndex = -1;
  s.append(el('p', 'tag', a.good ? d.good : d.wait), v);
  if(lang === 'en') s.append(el('p', 'r', a.r));
  s.append(f, dl);
  const i = sched.items.findIndex(it => it.no === a.ep);
  if(i >= 0){
    const it = sched.items[i], b = el('button', 'sh-ep'), im = el('img'), t = el('span');
    im.src = 'art/' + (KAND[it.kand] || 0) + '.svg'; im.alt = '';
    t.append(el('small', '', link), el('b', '', it.title), el('small', '', d.listen + ' ' + it.no + ' · ' + it.kand));
    b.append(im, t); b.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.800v14.400c0 .9 1 1.500 1.800 1l11.400-7.200c.7-.5.7-1.500 0-2L8.800 3.800C8 3.300 7 3.900 7 4.800z"/></svg>');
    b.onclick = () => { track('radio shalaka', {step:'episode'}); shut(); choose(i); };
    s.append(b);
  }
  const act = el('div', 'sh-do'), wa = el('a', 'big', d.share), re = el('button', 'line', d.again);
  wa.target = '_blank'; wa.rel = 'noopener'; wa.href = 'https://wa.me/?text=' + encodeURIComponent('🙏 ' + d.told + '\n\n*' + a.v.join('\n') + '*\n\n' + fruit + '\n\n' + d.too + '\nhttps://puraanic.com/ramshalaka');
  wa.onclick = () => track('radio shalaka', {step:'share'}); re.onclick = ready;
  act.append(wa, re); s.append(act, el('p', 'n', d.note));
  body.replaceChildren(s); body.scrollTop = 0;
  if(!again){ f.focus({preventScroll:true}); track('radio shalaka', {step:'answer'}); }
}
function open(fromLink){
  if(box.open) return;
  document.querySelectorAll('dialog[open]').forEach(o => o.close());
  pushed = !fromLink; if(pushed) history.pushState(null, '', '#ramshalaka');      // so the phone's back button closes the sheet
  ready(); box.showModal(); box.focus(); track('radio shalaka', {step:'open'});
}
function shut(){ if(box.open) box.close(); }
box.addEventListener('close', () => {
  quiet(); document.querySelectorAll('.sh-lens').forEach(e => e.remove());
  if(location.hash === '#ramshalaka'){ if(pushed) history.back(); else history.replaceState(null, '', location.pathname + location.search); }
  pushed = false;
});
addEventListener('popstate', () => { if(location.hash === '#ramshalaka') open(true); else shut(); });
x.onclick = shut; box.addEventListener('click', e => { if(e.target === box) shut(); });
ask.onclick = () => open(false);
function words(){                                // called again when the language changes
  const d = W[lang]; title.textContent = d.name; x.setAttribute('aria-label', d.close);
  ask.replaceChildren(el('span', '', d.ask), el('b', '', d.askBtn)); ask.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>');
}
words(); $('lang').addEventListener('click', words);
if(location.hash === '#ramshalaka') open(true);
window.shalaka = {GRID, ANSWERS};
})();
