(function(){var HOST=document.getElementById('wnc-quiz');if(!HOST)return;
/* The 5 Shades of Disappointment - new style (17 Dec 2026).
Questions, the 1-5 answer scale, the shade each question counts toward, the tie order and every result
were copied word for word from the old Sassy Funnels page (womenneedconnection.com/5-shades-quiz).
Scoring is unchanged: each answer adds 1-5 points to its shade; the shade with the most points wins. */
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600&display=swap';document.head.appendChild(l);
var st=document.createElement('style');st.textContent=":root{--plum:#1f1d2a;--plum-raised:#2c2939;--plum-line:#433f55;--cream:#fefbf6;--text:#e9e7f7;--quiet:#b9b4cc;--orange:#ff6d4d;--orange-soft:#ff8a6e;--green:#8cb731;--ink:#2b2b2b;--serif:\"Playfair Display\",Georgia,serif;--sans:Inter,\"Helvetica Neue\",Arial,sans-serif;color-scheme:dark}#wnc-quiz *,#wnc-quiz *::before,#wnc-quiz *::after{box-sizing:border-box}html,body{height:100%}body{background:var(--plum);color:var(--text);font-family:var(--sans);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}"
+"#wnc-quiz .app{min-height:100vh;display:flex;flex-direction:column;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));background:var(--plum);color:var(--text);font-family:var(--sans)}"
+".top{width:100%;max-width:480px;margin:0 auto;padding-block:14px 6px;display:grid;grid-template-columns:40px 1fr 40px;align-items:center;gap:10px}.back{width:40px;height:40px;border:0;background:none;color:var(--quiet);font-size:22px;cursor:pointer;border-radius:50%}.back:hover{background:var(--plum-raised);color:var(--cream)}.back[hidden]{display:block;visibility:hidden}"
+".back:focus-visible,.btn:focus-visible,.dot:focus-visible,.linkbtn:focus-visible,input:focus-visible{outline:2px solid var(--orange-soft);outline-offset:3px}"
+".bar{height:6px;background:var(--plum-raised);border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:var(--green);border-radius:99px;transition:width .5s ease}.leaf{width:32px;height:32px;justify-self:end;transition:transform .5s ease}"
+"#wnc-quiz main{flex:1;width:100%;max-width:480px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding-block:18px 32px;gap:22px}"
+".screen{display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;animation:in .45s ease both}@keyframes in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}"
+".eyebrow{font-size:13px;letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft);font-weight:500}#wnc-quiz h1,#wnc-quiz h2{font-family:var(--serif);font-weight:400;color:var(--cream);letter-spacing:-.015em;line-height:1.12;text-wrap:balance;margin:0}#wnc-quiz h1{font-size:clamp(28px,6vw,34px)}#wnc-quiz h2{font-size:clamp(23px,5vw,28px)}#wnc-quiz h1 em,#wnc-quiz h2 em{color:var(--orange-soft);font-style:italic}"
+".lead{max-width:30em;color:var(--text);margin:0;text-wrap:pretty}.small{font-size:14px;color:var(--quiet);margin:0}.who{font-size:14px;color:var(--green);font-weight:600;letter-spacing:.3px;margin:0}"
+".btn{appearance:none;border:0;background:var(--orange);color:var(--ink);font:600 16px var(--sans);letter-spacing:.5px;padding:17px 34px;border-radius:12px;cursor:pointer;width:100%;max-width:340px;box-shadow:0 8px 22px rgba(0,0,0,.28);transition:transform .15s}.btn:hover{transform:translateY(-1px)}.btn[disabled]{opacity:.35;cursor:default;transform:none}.btn.ghost{background:transparent;color:var(--orange);box-shadow:inset 0 0 0 1.5px var(--orange)}a.btn{display:block;text-decoration:none;text-align:center}"
+".linkbtn{appearance:none;border:0;background:none;color:var(--quiet);font:400 14px var(--sans);text-decoration:underline;cursor:pointer;padding:6px}"
+".pic-scene{width:220px;max-width:100%;height:auto;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:rise .6s ease both}.big-pic{width:240px}.hands-pic{width:200px}@keyframes rise{from{opacity:.4;transform:scale(.96)}to{opacity:1;transform:none}}"
+".creds{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}.cred{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;color:var(--quiet)}.cred b{font:400 24px var(--serif);color:var(--cream)}"
+".swatches{display:flex;justify-content:center;gap:12px;padding:6px 0}.sw{width:30px;height:30px;border-radius:50%;box-shadow:0 6px 16px rgba(0,0,0,.35);animation:bob 3.2s ease-in-out infinite}.sw:nth-child(2){animation-delay:.3s}.sw:nth-child(3){animation-delay:.6s}.sw:nth-child(4){animation-delay:.9s}.sw:nth-child(5){animation-delay:1.2s}.swatches.big .sw{width:46px;height:46px;opacity:.35;transition:opacity .6s,transform .6s}.swatches.big .sw.me{opacity:1;transform:scale(1.35);animation:glow 2.4s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-4px)}}@keyframes glow{50%{box-shadow:0 0 0 8px rgba(255,255,255,.08),0 6px 16px rgba(0,0,0,.35)}}"
+".qcard{background:var(--plum-raised);border:1px solid var(--plum-line);border-radius:18px;padding:26px 22px;width:100%}.qtext{font-family:var(--serif);font-size:clamp(21px,4.6vw,25px);line-height:1.3;color:var(--cream);margin:0;text-wrap:balance}"
+".scale{display:grid;gap:10px;width:100%}.dot{appearance:none;display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:var(--plum-raised);color:var(--text);border:1px solid var(--plum-line);border-radius:14px;padding:13px 16px;font:400 16px/1.3 var(--sans);cursor:pointer;transition:background .15s,border-color .15s,transform .15s}.dot:hover{border-color:var(--quiet);transform:translateY(-1px)}.dot .n{flex:none;width:30px;height:30px;border-radius:50%;border:1.5px solid var(--quiet);display:grid;place-items:center;font:600 14px var(--sans);color:var(--quiet)}.dot.on{background:var(--cream);color:var(--ink);border-color:var(--cream)}.dot.on .n,.dot.was .n{background:var(--orange);border-color:var(--orange);color:var(--ink)}.dot.was{border-color:var(--orange-soft)}"
+".card{background:var(--plum-raised);border:1px solid var(--plum-line);border-radius:16px;padding:20px 22px;text-align:left;width:100%}.card h3{margin:0 0 12px;font:500 13px var(--sans);letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft)}.card p{margin:0 0 12px}.card p:last-child{margin-bottom:0}"
+".rows{display:grid;gap:14px}.row{display:grid;gap:6px}.row span{display:flex;justify-content:space-between;font-size:14px}.row span b{font-weight:600;color:var(--cream)}.row.me span{color:var(--cream);font-weight:600}.track{height:8px;border-radius:99px;background:var(--plum);overflow:hidden}.track i{display:block;height:100%;width:0;border-radius:99px;transition:width 1.1s ease}"
+".quote{margin-top:16px;background:var(--cream);color:var(--ink);border-radius:16px;padding:26px 24px 22px;max-width:380px;width:100%;position:relative;font-family:var(--serif);font-style:italic;font-size:20px;line-height:1.35;text-align:left}.quote::before{content:\"\\201C\";position:absolute;top:-30px;left:18px;font:400 72px/1 var(--serif);color:var(--orange-soft)}"
+".sig{font-family:var(--serif);font-style:italic;color:var(--cream);font-size:18px;margin:4px 0 0}"
+"#wnc-quiz input[type=email],#wnc-quiz input[type=text]{width:100%;max-width:360px;padding:16px 18px;border-radius:12px;border:1px solid var(--plum-line);background:var(--cream);color:var(--ink);font:400 16px var(--sans)}.err{color:#ff8a6e;font-size:14px;margin:0}"
+".disc{font-size:13px;color:var(--quiet);text-align:left;margin:0;border-left:2px solid var(--plum-line);padding-left:12px}"
+".cta{background:linear-gradient(180deg,#2c2939,#262333);border:1px solid var(--plum-line);border-radius:18px;padding:26px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}"
+".foot{font-size:12px;color:var(--quiet);text-align:center;padding-block:4px 16px}"
+"@media (max-height:760px){#wnc-quiz main{padding-block:8px 14px;gap:14px}.screen{gap:14px}.pic-scene{width:170px}.big-pic{width:180px}.hands-pic{width:150px}.qcard{padding:18px 16px}.dot{padding:10px 14px}.scale{gap:8px}}"
+"@media (prefers-reduced-motion:reduce){.screen,.pic-scene,.sw,.swatches.big .sw.me{animation:none}.bar i,.leaf,.track i{transition:none}}";
document.head.appendChild(st);
HOST.innerHTML="<div class=\"app\"><div class=\"top\"><button class=\"back\" id=\"back\" aria-label=\"Go back\" hidden>&#8249;</button><div class=\"bar\" aria-hidden=\"true\"><i id=\"bar\"></i></div><img class=\"leaf\" id=\"leaf\" alt=\"Women Need Connection\" src=\"https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab491ca1c60e4d8077c1.png\"></div><main id=\"main\" aria-live=\"polite\"></main><div class=\"foot\">&copy; Kerry O'Reilly &middot; The Five Shades of Disappointment</div></div>";

/* Preview switch: while true, nothing is sent to GoPlus. */
var PREVIEW = false;
/* GoPlus workflow "Five Shades of Disappointment Quiz" (inbound webhook). */
var WEBHOOK = "https://services.leadconnectorhq.com/hooks/1c9yr9nz1RAhczmH66u6/webhook-trigger/b394538a-6521-48b1-9aa0-32bc494eca48";
/* End buttons: main = free training, second = waiting list. Change these two lines if Dr O picks other pages. */
var TRAINING = "https://podcast.womenneedconnection.com/get-on-the-list";
var WAITLIST = "https://womenneedconnection.com/you-do-you-ill-do-me-waitlist-opt-in-page";

var IMG = {
 intro: "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5aa0f7dd9c0a81d30e.png",
 hands: "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab59d3a37f5ae471f6e9.jpeg",
 half: "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f732.png",
 email: "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f734.png"
};

var INTRO = {
 eyebrow: "A quiz &middot; 2 minutes &middot; for women who suspect they've been mislabeling something",
 h1: "Which shade of <em>disappointment</em> are you actually living in?",
 lead1: "\u201CDisappointment\u201D is a word most of us use as a catch-all \u2014 when really, what we're feeling is one of five distinct things. Each one points to something different underneath. And you can't move toward a desire you can't name.",
 lead2: "Answer 15 short prompts honestly. There are no right answers \u2014 only more or less honest ones.",
 btn: "Begin"
};

var SCALE = ["Not me at all","Rarely true","Sometimes true","Often true","Yes \u2014 this is me"];

var QUESTIONS = [
 { text: "When something doesn't go the way I hoped, I can usually name it, feel it, and move on within a few days.", shade: "disappointment" },
 { text: "There's a low hum of irritation under most of my interactions, and I can't always point to one specific cause.", shade: "resentment" },
 { text: "I feel a pull toward a kind of life I haven't yet given myself permission to want.", shade: "longing" },
 { text: "I'm grieving a version of my relationship or future that I had built my life around and now have to let go of.", shade: "disillusionment" },
 { text: "I miss a version of myself that I'm not sure I'll meet again.", shade: "grief" },
 { text: "My disappointments tend to be about specific recent events \u2014 not long-running patterns.", shade: "disappointment" },
 { text: "I've stopped naming the things that bother me, because it never seems to land or change anything.", shade: "resentment" },
 { text: "When I let myself daydream, something aches in my chest \u2014 almost like the wanting itself is the answer.", shade: "longing" },
 { text: "The hardest part of what I'm going through isn't what happened \u2014 it's letting go of who I thought we were.", shade: "disillusionment" },
 { text: "Something or someone I love is genuinely lost, and that loss is real, not just a change.", shade: "grief" },
 { text: "I keep score in my close relationships, even when I don't want to.", shade: "resentment" },
 { text: "I sense a desire that doesn't have a clear or available object yet \u2014 and I find myself translating it into something safer before I can fully feel it.", shade: "longing" },
 { text: "I keep catching myself reaching for an idea of someone \u2014 or of my future \u2014 that I now know wasn't fully real.", shade: "disillusionment" },
 { text: "I find myself quietly mourning a dream I've stopped allowing myself to have.", shade: "grief" },
 { text: "I've been doing more than my share for a long time, and I'm not sure anyone has noticed.", shade: "resentment" }
];

var SHADES = {
 disappointment: {
  title: "Disappointment", color: "#b9b4cc",
  lede: "Pure disappointment. An unmet expectation. Something you hoped for did not arrive in the form you anticipated.",
  body: "<p>This is the simplest of the five \u2014 and the most survivable. If this is your dominant shade, it's a good sign: you're naming what you feel close to when it happens, and the disappointment is staying disappointment rather than turning into something heavier.</p><p>Worth checking, though: is it possible you're <em>calling</em> everything disappointment to keep it from becoming something larger? Most women I work with label everything disappointment when they are actually living in one of the four shades beneath it. Read the other four and notice if one of them lands harder than this one did.</p>",
  quote: null
 },
 disillusionment: {
  title: "Disillusionment", color: "#8cb731",
  lede: "Not just disappointed by what happened \u2014 mourning a version of reality you built your life around.",
  body: "<p>Disillusionment is qualitatively different from disappointment. It involves the collapse of an idealization \u2014 a version of your partner, your relationship, your future self that you constructed and committed to and have now had to let go of.</p><p>Disillusionment is the grief of the story we told ourselves. The work here isn't to get the story back. It's to let the old story die honestly, so a more honest one can begin.</p>",
  quote: null
 },
 resentment: {
  title: "Resentment", color: "#ff6d4d",
  lede: "What disappointment becomes when it cannot be named and cannot be expressed.",
  body: "<p>This is the one to pay particular attention to \u2014 it's where most of the women I work with actually live, without knowing it. Resentment accumulates in silence. It is the sediment of everything that was swallowed to keep the peace.</p><p>The route out is not catharsis. It's giving the desire underneath the resentment language and a witness \u2014 starting with yourself.</p>",
  quote: "Resentment is not anger. It is a desire that was never allowed to speak."
 },
 grief: {
  title: "Grief", color: "#7d9bd1",
  lede: "Backward-facing. Not about what might have been \u2014 about what was real, and is now gone.",
  body: "<p>A relationship. A version of yourself you had to leave behind. A dream you've stopped allowing yourself to have. Grief asks for time and witnessing, not solutions.</p><p>If grief is your dominant shade, the most important thing you can do right now is not rush yourself. Naming the loss specifically \u2014 rather than letting it stay vague \u2014 is often where the movement starts.</p>",
  quote: null
 },
 longing: {
  title: "Longing", color: "#f0a64a",
  lede: "Forward-facing. Desire without a clear or available object \u2014 yet.",
  body: "<p>Longing is the most diagnostically important of the five, and the one that gets suppressed before it can fully surface. When a woman can feel her longing without immediately translating it into something safer, she is very close to knowing what she actually values.</p><p>If longing is your dominant shade, don't talk yourself out of it. Stay with the wanting long enough to hear what it's pointing toward.</p>",
  quote: "Longing is not weakness. Longing is a compass. It is pointing you toward the life you have not yet given yourself permission to want."
 }
};
/* Same order the old quiz used to break a tie. */
var TIE_ORDER = ["longing","grief","resentment","disillusionment","disappointment"];
var ORDER = ["disappointment","resentment","longing","disillusionment","grief"];

/* ---------- screens ---------- */
var HALF = Math.ceil(QUESTIONS.length/2);
var S = [{t:'intro'},{t:'hands'}];
QUESTIONS.forEach(function(q,k){ if(k===HALF) S.push({t:'half'}); S.push({t:'q',k:k}); });
S.push({t:'build'},{t:'email'},{t:'result'});

var answers = new Array(QUESTIONS.length).fill(null);
var i = 0, hist = [], leadEmail = "", leadName = "";
var main = document.getElementById('main'), bar = document.getElementById('bar'), leaf = document.getElementById('leaf'), back = document.getElementById('back');
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function go(n){ hist.push(i); i = n; render(); window.scrollTo(0,0); }
function next(){ go(i+1); }
back.onclick = function(){ if(hist.length){ i = hist.pop(); render(); window.scrollTo(0,0); } };

function totals(){ var t = {disappointment:0,disillusionment:0,resentment:0,grief:0,longing:0}; answers.forEach(function(a,k){ t[QUESTIONS[k].shade] += (a||0); }); return t; }
function maxFor(s){ return QUESTIONS.filter(function(q){ return q.shade===s; }).length*5; }
function pct(t,s){ return Math.round(t[s]/maxFor(s)*100); }
function dominant(){ var t = totals(), m = Math.max.apply(null, Object.keys(t).map(function(k){ return t[k]; })); for(var n=0;n<TIE_ORDER.length;n++){ if(t[TIE_ORDER[n]]===m) return TIE_ORDER[n]; } return "disappointment"; }
function swatches(cls, me){ return '<div class="swatches '+(cls||'')+'" aria-hidden="true">'+ORDER.map(function(s){ return '<span class="sw'+(s===me?' me':'')+'" style="background:'+SHADES[s].color+'"></span>'; }).join('')+'</div>'; }
function rowsHTML(me){ var t = totals(); return '<div class="rows">'+ORDER.slice().sort(function(a,b){ return t[b]-t[a]; }).map(function(s){ return '<div class="row'+(s===me?' me':'')+'"><span>'+SHADES[s].title+'<b>'+pct(t,s)+'%</b></span><div class="track"><i data-w="'+pct(t,s)+'" style="background:'+SHADES[s].color+'"></i></div></div>'; }).join('')+'</div>'; }

function render(){
 var s = S[i], h = '', cls = 'screen';
 bar.style.width = Math.round(i/(S.length-1)*100) + '%';
 leaf.style.transform = 'scale('+(1+i/(S.length-1)*.35)+') rotate('+(i*2)+'deg)';
 back.hidden = (i===0 || s.t==='result');
 if(s.t==='intro'){
  h = '<div class="eyebrow">'+INTRO.eyebrow+'</div><h1>'+INTRO.h1+'</h1>'
   + '<img class="pic-scene big-pic" src="'+IMG.intro+'" alt="A woman by a window, phone in her lap, deciding not to say anything" width="240" height="180">'
   + swatches('', null)
   + '<p class="lead">'+INTRO.lead1+'</p><p class="lead">'+INTRO.lead2+'</p>'
   + '<button class="btn" data-next>'+INTRO.btn+'</button><p class="small">15 prompts &middot; about 2 minutes &middot; no one sees your answers but you.</p>';
 }
 if(s.t==='hands'){
  h = '<img class="pic-scene hands-pic" src="'+IMG.hands+'" alt="Dr. Kerry O\'Reilly" width="200" height="200">'
   + '<h2>You\u2019re in <em>good hands</em></h2>'
   + '<p class="lead">This quiz was written by Dr. Kerry O\'Reilly, a psychoanalyst and couples therapist who has spent over 20 years helping women and couples find their way back to each other, and to themselves.</p>'
   + '<div class="creds"><div class="cred"><b>20+</b>years helping women and couples</div><div class="cred"><b>'+QUESTIONS.length+'</b>short prompts</div><div class="cred"><b>5</b>possible shades</div></div>'
   + '<button class="btn" data-next>I\u2019m ready</button>';
 }
 if(s.t==='half'){
  h = '<img class="pic-scene" src="'+IMG.half+'" alt="A woman resting with her hand on her heart" width="220" height="165">'
   + '<div class="eyebrow">Halfway there</div><h2>Take one slow breath <em>out</em>.</h2>'
   + '<p class="lead">There are no right answers here, only honest ones. '+(QUESTIONS.length-HALF)+' more to go.</p>'
   + '<button class="btn" data-next>Keep going</button>';
 }
 if(s.t==='q'){
  var q = QUESTIONS[s.k];
  h = '<div class="eyebrow">'+(s.k+1)+' / '+QUESTIONS.length+'</div>'
   + '<div class="qcard"><p class="qtext">'+esc(q.text)+'</p></div>'
   + '<div class="scale" role="group" aria-label="Pick the answer that lands">'
   + SCALE.map(function(txt,n){ return '<button class="dot'+(answers[s.k]===n+1?' was':'')+'" data-o="'+(n+1)+'"><span class="n">'+(n+1)+'</span><span>'+esc(txt)+'</span></button>'; }).join('')
   + '</div><p class="small">Pick the answer that lands</p>';
 }
 if(s.t==='build'){
  h = '<h2>Reading your <em>answers</em></h2><p class="small">Based on your '+QUESTIONS.length+' answers</p>'
   + swatches('', null)
   + '<div class="card">'+rowsHTML(null)+'</div>'
   + '<button class="btn" data-next id="cont" disabled>Continue</button>';
 }
 if(s.t==='email'){
  h = '<img class="pic-scene" src="'+IMG.email+'" alt="A woman smiling as she opens a glowing envelope" width="220" height="165">'
   + '<div class="eyebrow">Your result is ready</div><h2>Where should I <em>send it</em>?</h2>'
   + '<p class="lead">I\'ll send your result + a short reflection on what to do with it. No spam \u2014 just the next honest step.</p>'
   + '<form id="f" novalidate style="display:flex;flex-direction:column;align-items:center;gap:12px;width:100%">'
   + '<input type="text" id="fn" placeholder="First name" autocomplete="given-name" required value="'+esc(leadName)+'">'
   + '<input type="email" id="em" placeholder="Your email" autocomplete="email" required value="'+esc(leadEmail)+'">'
   + '<p class="err" id="err" hidden>Please add your first name and check your email address.</p>'
   + '<button class="btn" type="submit">See my shade</button></form>'
   + '<p class="small">You can unsubscribe any time. Your email is held only by me.</p>'
   + '<button class="linkbtn" type="button" id="skip">Skip and see my result</button>';
 }
 if(s.t==='result'){
  cls += ' results';
  var d = dominant(), sh = SHADES[d];
  h = '<div class="eyebrow">Your dominant shade</div>'
   + swatches('big', d)
   + '<h1>You\u2019re living in <em>'+esc(sh.title.toLowerCase())+'</em>.</h1>'
   + '<p class="lead" style="font-size:18px">'+sh.lede+'</p>'
   + '<div class="card">'+sh.body+'<p>This isn\'t a diagnosis. It\'s a starting point. The reason it matters is not academic \u2014 it\'s because you cannot move toward a desire you cannot name.</p><p class="sig">\u2014 Kerry</p></div>'
   + (sh.quote ? '<div class="quote">'+esc(sh.quote)+'</div>' : '')
   + '<div class="card"><h3>Your full picture</h3>'+rowsHTML(d)+'</div>'
   + '<p class="disc">This is a reflection, not a test or a diagnosis. If you ever feel unsafe at home, please talk to someone you trust or a professional.</p>'
   + '<div class="cta"><h2>There\u2019s more to <em>your story</em>.</h2>'
   + '<p class="lead">Your pattern made sense once. It doesn\u2019t have to run your life now. Start with Dr. O\'Reilly\u2019s free training, and get on the waiting list for her 12-week live course for women who have gone quiet, lost confidence, or find it hard to stand up for themselves.</p>'
   + '<a class="btn" href="'+TRAINING+'" target="_blank" rel="noopener">Watch the free training</a>'
   + '<a class="btn ghost" href="'+WAITLIST+'" target="_blank" rel="noopener">Join the waiting list</a>'
   + '<button class="linkbtn" type="button" id="again">Take it again</button></div>';
 }
 main.innerHTML = '<section class="'+cls+'">'+h+'</section>';
 wire(s);
}

function growBars(){ var els = main.querySelectorAll('.track i'); setTimeout(function(){ els.forEach(function(el){ el.style.width = Math.max(4, +el.getAttribute('data-w')) + '%'; }); }, 250); }

function wire(s){
 main.querySelectorAll('[data-next]').forEach(function(b){ b.onclick = next; });
 main.querySelectorAll('[data-o]').forEach(function(b){ b.onclick = function(){
  main.querySelectorAll('[data-o]').forEach(function(x){ x.classList.remove('on','was'); });
  b.classList.add('on'); answers[s.k] = +b.getAttribute('data-o');
  setTimeout(next, 300);
 }; });
 if(s.t==='build'){ growBars(); setTimeout(function(){ var c = document.getElementById('cont'); if(c){ c.disabled = false; c.focus({preventScroll:true}); } }, 1500); }
 if(s.t==='email'){
  var f = document.getElementById('f'), em = document.getElementById('em'), fn = document.getElementById('fn'), err = document.getElementById('err');
  f.onsubmit = function(e){ e.preventDefault(); var v = em.value.trim(), n = fn.value.trim();
   if(!n || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ err.hidden = false; (n?em:fn).focus(); return; }
   leadEmail = v; leadName = n; submitLead(); next(); };
  document.getElementById('skip').onclick = next;
 }
 if(s.t==='result'){ growBars(); document.getElementById('again').onclick = function(){ answers.fill(null); hist = []; i = 0; render(); window.scrollTo(0,0); }; }
}

/* Sends first name and email (as the old quiz did) plus the result, to the GoPlus workflow. */
function submitLead(){
 if(PREVIEW) return;
 var t = totals(), d = dominant();
 fetch(WEBHOOK, {method:"POST", headers:{"Content-Type":"application/json"},
  body: JSON.stringify({first_name:leadName, email:leadEmail, quiz:"five_shades", result_label:SHADES[d].title, dominant_shade:d,
   disappointment:t.disappointment, disillusionment:t.disillusionment, resentment:t.resentment, grief:t.grief, longing:t.longing})}).catch(function(e){ console.error(e); });
}

render();
})();
