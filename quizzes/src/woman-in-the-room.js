(function(){var HOST=document.getElementById('wnc-quiz');if(!HOST)return;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600&display=swap';document.head.appendChild(l);var st=document.createElement('style');st.textContent=":root{--plum:#1f1d2a;--plum-raised:#2c2939;--plum-line:#433f55;--cream:#fefbf6;--text:#e9e7f7;--quiet:#b9b4cc;--orange:#ff6d4d;--orange-soft:#ff8a6e;--green:#8cb731;--tile-on:#fefbf6;--ink:#2b2b2b;--serif:\"Playfair Display\",Georgia,serif;--sans:Inter,\"Helvetica Neue\",Arial,sans-serif;color-scheme:dark}*,*::before,*::after{box-sizing:border-box}html,body{height:100%}body{background:var(--plum);color:var(--text);font-family:var(--sans);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}.app{min-height:100%;display:flex;flex-direction:column;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}.top{width:100%;max-width:480px;margin:0 auto;padding-block:14px 6px;display:grid;grid-template-columns:40px 1fr 40px;align-items:center;gap:10px}.back{width:40px;height:40px;border:0;background:none;color:var(--quiet);font-size:22px;cursor:pointer;border-radius:50%}.back:hover{background:var(--plum-raised);color:var(--cream)}.back:focus-visible,.btn:focus-visible,.tile:focus-visible,.dot:focus-visible,input:focus-visible{outline:2px solid var(--orange-soft);outline-offset:3px}.bar{height:6px;background:var(--plum-raised);border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:var(--green);border-radius:99px;transition:width .5s ease}.leaf{width:32px;height:32px;justify-self:end;transition:transform .5s ease}main{flex:1;width:100%;max-width:480px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding-block:18px 32px;gap:22px}.screen{display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;animation:in .45s ease both}@keyframes in{from{opacity:.0;transform:translateY(10px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.screen{animation:none}.bar i,.leaf{transition:none}}.eyebrow{font-size:13px;letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft);font-weight:500}h1,h2{font-family:var(--serif);font-weight:400;color:var(--cream);letter-spacing:-.015em;line-height:1.12;text-wrap:balance;margin:0}h1{font-size:clamp(28px,6vw,34px)}h2{font-size:clamp(24px,5vw,30px)}h1 em,h2 em{color:var(--orange-soft);font-style:italic}.lead{max-width:30em;color:var(--text);margin:0;text-wrap:pretty}.small{font-size:14px;color:var(--quiet);margin:0}.btn{appearance:none;border:0;background:var(--orange);color:var(--ink);font:600 16px var(--sans);letter-spacing:.5px;padding:17px 34px;border-radius:12px;cursor:pointer;width:100%;max-width:340px;box-shadow:0 8px 22px rgba(0,0,0,.28);transition:transform .15s}.btn:hover{transform:translateY(-1px)}.btn.ghost{background:transparent;color:var(--orange);box-shadow:inset 0 0 0 1.5px var(--orange);margin-top:12px}a.btn{display:block;text-decoration:none;text-align:center;box-sizing:border-box}.after{display:flex;flex-direction:column;align-items:center;gap:16px;width:100%}.btn[disabled]{opacity:.35;cursor:default;transform:none}.tiles{display:grid;gap:12px;width:100%}.tiles.two{grid-template-columns:1fr 1fr}.tile{appearance:none;display:flex;align-items:center;gap:14px;text-align:left;width:100%;background:var(--plum-raised);color:var(--text);border:1px solid var(--plum-line);border-radius:14px;padding:16px 18px;font:400 16px/1.4 var(--sans);cursor:pointer;transition:background .15s,border-color .15s,transform .15s}.tile:hover{border-color:var(--quiet);transform:translateY(-1px)}.tile.pic{flex-direction:column;justify-content:center;text-align:center;padding:20px 12px;min-height:150px;gap:10px;font-size:15px}.tile svg{flex:none}.tile.on{background:var(--tile-on);color:var(--ink);border-color:var(--tile-on)}.check{flex:none;width:22px;height:22px;border-radius:6px;border:1.5px solid var(--quiet);display:grid;place-items:center}.tile.on .check{background:var(--orange);border-color:var(--orange)}.tile.on .check::after{content:\"\";width:9px;height:5px;border:2px solid var(--ink);border-top:0;border-right:0;transform:rotate(-45deg) translate(1px,-1px)}.quote{margin-top:16px;background:var(--cream);color:var(--ink);border-radius:16px;padding:26px 24px 22px;max-width:380px;width:100%;position:relative;font-family:var(--serif);font-style:italic;font-size:21px;line-height:1.35}.quote::before{content:\"\\201C\";position:absolute;top:-30px;left:18px;font:400 72px/1 var(--serif);color:var(--orange-soft)}.scale{display:flex;gap:10px;justify-content:center}.dot{width:52px;height:52px;border-radius:12px;border:1px solid var(--plum-line);background:var(--plum-raised);color:var(--cream);font:600 18px var(--sans);cursor:pointer}.dot:hover{border-color:var(--quiet)}.dot.on{background:var(--cream);color:var(--ink)}.ends{display:flex;justify-content:space-between;width:100%;max-width:300px;font-size:13px;color:var(--quiet)}.creds{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}.cred{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;color:var(--quiet)}.cred b{font:400 24px var(--serif);color:var(--cream)}.card{background:var(--plum-raised);border:1px solid var(--plum-line);border-radius:16px;padding:20px 22px;text-align:left;width:100%}.card h3{margin:0 0 10px;font:500 13px var(--sans);letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft)}.card ul{margin:0;padding-left:20px;display:grid;gap:6px}.card p{margin:0}.belief{font-family:var(--serif);font-style:italic;font-size:20px;color:var(--cream);line-height:1.35}.build{display:grid;gap:16px;width:100%;text-align:left}.build .row{display:grid;gap:6px}.build .row span{display:flex;justify-content:space-between;font-size:14px}.build .row small{color:var(--quiet)}.build .track{height:6px;border-radius:99px;background:var(--plum-raised);overflow:hidden}.build .track i{display:block;height:100%;width:0;border-radius:99px;transition:width 1.1s ease}input[type=email]{width:100%;max-width:360px;padding:16px 18px;border-radius:12px;border:1px solid var(--plum-line);background:var(--cream);color:var(--ink);font:400 16px var(--sans)}.sample{font-size:12px;color:var(--quiet);text-align:center;padding-block:4px 14px}.fig{display:block;flex:none;overflow:visible}.tile .fig{width:76px;height:57px}.hero{width:170px;max-width:55%;height:auto;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:bob 4s ease-in-out infinite}.pic-scene{width:220px;max-width:100%;height:auto;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:rise .6s ease both}.ans{width:88px;height:66px;object-fit:cover;border-radius:10px;flex:none}.girls{display:flex;justify-content:center;gap:10px;width:100%}.girls img{width:clamp(64px,20vw,92px);aspect-ratio:3/4;object-fit:cover;border-radius:18px;box-shadow:0 8px 20px rgba(0,0,0,.35);animation:bob 3.6s ease-in-out infinite}.girls.two img{width:clamp(110px,34vw,150px)}.gf{margin:0;display:flex;flex-direction:column;align-items:center;gap:6px}.gf figcaption{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.8}.garrow{align-self:center;display:flex;color:#ff7a59;margin-bottom:22px}.garrow svg{width:30px;height:30px}.girls img:nth-child(2){animation-delay:.5s}.girls img:nth-child(3){animation-delay:1s}.girls img:nth-child(4){animation-delay:1.5s}@media (prefers-reduced-motion:reduce){.girls img{animation:none}}@keyframes rise{from{opacity:.4;transform:scale(.96)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.hero,.pic-scene{animation:none}}.tile span:last-child{min-width:0}.scene{width:210px;height:auto;max-width:100%;aspect-ratio:200/110}.fo{fill:var(--orange-soft)}.fl{fill:var(--quiet)}.fg{fill:var(--green)}.fc{fill:var(--cream)}.so{stroke:var(--orange-soft)}.sl{stroke:var(--quiet)}.sc{stroke:var(--cream)}.ln{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.tile.on .fc{fill:var(--ink)}.tile.on .sc{stroke:var(--ink)}.tile.on .fl{fill:#8a84a3}.tile.on .sl{stroke:#8a84a3}.fig .a{transform-box:fill-box;transform-origin:50% 100%}.a-bob{animation:bob 2.4s ease-in-out infinite}.a-droop{animation:droop 3s ease-in-out infinite}.fig .a-pulse{animation:pulse 1.8s ease-in-out infinite;transform-origin:50% 50%}.fig .a-wag{animation:wag 1.2s ease-in-out infinite;transform-origin:0% 50%}.a-shrink{animation:shrink 2.6s ease-in-out infinite}.a-toss{animation:toss 1.4s ease-in-out infinite}.a-fade{animation:fade 3s ease-in-out infinite}.a-away{animation:away 3.2s ease-in-out infinite}.a-drop{animation:drop 1.6s linear infinite}.a-drift{animation:drift 4s ease-in-out infinite}.fig .a-spin{animation:spin 4s linear infinite;transform-origin:50% 50%}.a-sway{animation:sway 2.8s ease-in-out infinite}.a-blink{animation:blink 2.4s ease-in-out infinite}.a-shake{animation:shake .5s ease-in-out infinite}.a-reach{animation:reach 3s ease-in-out infinite}.a-wave1{animation:wave1 3s ease-in-out infinite}.a-wave2{animation:wave2 3s ease-in-out infinite}.tile.pic svg{animation:bob 3.2s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-3px)}}@keyframes droop{0%,30%,100%{transform:none}50%,80%{transform:translateY(2.5px) rotate(8deg)}}@keyframes pulse{50%{transform:scale(1.25)}}@keyframes wag{50%{transform:rotate(14deg)}}@keyframes shrink{50%{transform:scale(.88)}}@keyframes toss{50%{transform:translateY(-10px)}}@keyframes fade{0%,25%,100%{opacity:1}55%,80%{opacity:.12}}@keyframes away{0%,20%,100%{transform:none}55%,80%{transform:translateX(8px)}}@keyframes drop{0%{transform:translateY(-4px);opacity:0}20%{opacity:1}100%{transform:translateY(9px);opacity:0}}@keyframes drift{50%{transform:translateX(5px)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes sway{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}@keyframes blink{0%,100%{opacity:.15}40%,70%{opacity:1}}@keyframes shake{50%{transform:translateX(2px)}}@keyframes reach{0%,20%,100%{transform:none}50%,70%{transform:translateX(-10px)}}@keyframes wave1{0%,20%,100%{opacity:1}50%,80%{opacity:0}}@keyframes wave2{0%,20%,100%{opacity:0}50%,80%{opacity:1}}@media (prefers-reduced-motion:reduce){.fig *,.tile.pic svg{animation:none!important}.a-wave1{opacity:0}.a-wave2{opacity:1}}@media (max-height:960px){main{padding-block:8px 12px;gap:12px}.screen{gap:12px}.pic-scene{width:180px}.hero{width:140px}.tile{padding:10px 14px}.tiles{gap:8px}.ans{width:64px;height:48px}.card{padding:10px 14px;font-size:14.5px;line-height:1.45}.card h3{margin-bottom:5px}.card ul{gap:2px}.result-pic{width:110px}.sample{padding-block:2px 8px}}@media (max-height:700px){h1{font-size:28px}h2{font-size:23px}.lead{font-size:15px;line-height:1.5}.pic-scene{width:150px}.hero{width:110px}.btn{padding:13px 24px}.tile{padding:8px 12px;font-size:15px}.tile.pic{min-height:110px;padding:12px 8px}.tile.pic svg{width:40px;height:40px}.ans{width:56px;height:42px}.creds{gap:8px}.cred{font-size:12px;gap:2px}.cred b{font-size:20px}.card{font-size:14px;line-height:1.45}.belief{font-size:17px}.result-pic{width:120px}.top{padding-block:8px 2px}}@media (max-height:800px){.result-pic{width:110px}.card{padding:9px 14px;font-size:14px;line-height:1.4}.card h3{font-size:12px;margin-bottom:4px}.belief{font-size:16px}.hands-pic{width:120px}.creds .cred{font-size:12px}.multi-pic{width:140px}}@media (max-height:700px){.result-pic{width:90px}.hands-pic{width:100px}.multi-pic{width:120px}.sample{font-size:11px}}@media (max-height:720px){.result-pic{width:76px}.card{padding:7px 12px;font-size:13.5px;line-height:1.38}.card ul{gap:0}.screen{gap:9px}main{padding-block:4px 8px}}.back[hidden]{display:block;visibility:hidden}.q-pic{width:200px}@media (max-height:800px){.q-pic{width:150px}}@media (max-height:700px){.q-pic{width:110px}}.opts{display:grid;gap:10px;width:100%}.opts .tile{justify-content:flex-start;align-items:flex-start;padding:14px 16px;text-align:left;gap:12px;line-height:1.4}.letter{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--quiet);display:grid;place-items:center;font:600 13px var(--sans);color:var(--quiet)}.tile.on .letter,.tile.was .letter{background:var(--orange);border-color:var(--orange);color:var(--ink)}.tile.was{border-color:var(--orange-soft)}.gauge{width:100%;text-align:center}.gauge .num{font:400 64px/1 var(--serif);color:var(--cream);margin:4px 0 2px}.gauge .num small{font-size:20px;color:var(--quiet)}.track5{position:relative;height:12px;border-radius:99px;margin:16px 4px 8px}.pin{position:absolute;top:50%;width:24px;height:24px;border-radius:50%;background:var(--cream);border:4px solid var(--plum);box-shadow:0 0 0 2px var(--cream);transform:translate(-50%,-50%);left:0;transition:left 1.4s cubic-bezier(.2,.8,.2,1)}.gauge .ends{max-width:none;margin:0 auto}.bands{display:grid;gap:6px;margin-top:14px;text-align:left}.bands div{display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--quiet);padding:6px 10px;border-radius:10px}.bands div.me{background:var(--plum);color:var(--cream);font-weight:600}.support{font-size:15px;color:var(--cream);background:var(--plum);border-radius:14px;padding:14px 16px;margin:0;text-align:left;width:100%}.credit{display:block;font-size:13px;color:var(--quiet);margin-top:10px}.disc{font-size:13px;color:var(--quiet);text-align:left;margin:0;border-left:2px solid var(--plum-line);padding-left:12px}.cta{background:linear-gradient(180deg,#2c2939,#262333);border:1px solid var(--plum-line);border-radius:18px;padding:26px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.err{color:#ff8a6e;font-size:14px;margin:0}.big-pic{width:240px}@media (max-height:800px){.big-pic{width:190px}.gauge .num{font-size:52px}}@media (max-height:700px){.big-pic{width:150px}.opts .tile{padding:10px 12px}.opts{gap:7px}}.results .result-pic{width:220px!important}.results .card{padding:18px 20px!important;font-size:15px!important;line-height:1.55!important}.results .card h3{margin-bottom:10px!important;font-size:13px!important}.results.screen{gap:18px!important}.who{font-size:14px;color:var(--green);font-weight:600;letter-spacing:.3px;margin:0}";document.head.appendChild(st);HOST.innerHTML="<div class=\"app\">\n  <div class=\"top\">\n    <button class=\"back\" id=\"back\" aria-label=\"Go back\" hidden>&#8249;</button>\n    <div class=\"bar\" aria-hidden=\"true\"><i id=\"bar\"></i></div>\n    <img class=\"leaf\" id=\"leaf\" alt=\"Women Need Connection\" src=\"https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab491ca1c60e4d8077c1.png\">\n  </div>\n  <main id=\"main\" aria-live=\"polite\"></main>\n</div>";const QIMG=["https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab661dee4a7aa10db604.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab66a0f7dd9c0a81d4b0.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab66bd36322ae237cb57.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab66bd36322ae237cb63.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab67a0f7dd9c0a81d4cd.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab671ca1c60e4d807b3d.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab671dee4a7aa10db620.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab701dee4a7aa10db780.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab70ddcd97ce5ad64146.png"];const PIMG={"r1": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab70a0f7dd9c0a81d60f.png", "r2": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab701ca1c60e4d807d02.png", "r3": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab70421749dec7ccce91.png"};
/* Preview switch: while true, nothing is sent to the contact list. Set to false when this goes on the website. */
const PREVIEW = false;
/* Are You the Woman in the Room? (/woman-in-the-room-quiz).
   Questions, answers and points copied word for word from the live quiz on 2 Nov 2026 (1-3 points each). Q8 and Q9 added 2 Nov 2026 at her request (placating, getting scared); total now 9-27.
   Only the lines approved in the Quiz Research Check doc have changed (Q2, Q6, Q7 and the three results). */
const WEBHOOK = "https://services.leadconnectorhq.com/hooks/Hf8xY4cnAxgIAUuAS3v9/webhook-trigger/45c957b9-9b3a-411d-9614-ef8c71d434be";
const MIN = 9, MAX = 27;
const GRAD = "linear-gradient(90deg,#ff8a6e 0%,#f0a64a 50%,#8cb731 100%)";
const ENDS = ["Managing the room","In the room"];
const INTRO = {
  eyebrow: "Free &middot; 3-minute reflection",
  h1: "Are you the woman in the room, or the woman <em>managing</em> the room?",
  alt: "A woman standing relaxed and confident at a warm gathering of friends",
  lead: "Some of us learned early to read every room and keep everyone okay. This shows how much of that you still carry.",
  who: "About all your relationships: partner, family, friends and work.",
  btn: "Start",
  small: "9 questions &middot; 3 minutes &middot; no right answers, just what’s true for you."
};
const HANDS = "This reflection was written by Dr. Kerry O'Reilly, a psychoanalyst and couples therapist who has spent over 20 years helping women stop shrinking to fit the room, and take their own place in it.";
const EMAIL_LEAD = "Add your name and email and I’ll show you your result, what it means, and a gentle next step.";
const ABOUT = "Some women hold their own place with people, even when it’s uncomfortable. Others shape themselves around everyone else’s moods and needs. This looks at where you are between the two, across all your relationships.";
const CREDIT = "Inspired by Murray Bowen’s idea of differentiation of self. This is a reflection, not a tested measure.";
const Q = [
 {t:"Someone you love is in a bad mood. You:", alt:"A woman in a kitchen noticing someone's grumpy mood, hand on her chest", o:[
  ["Immediately start scanning for what you might have done, and adjust.",1],
  ["Notice it, feel it in your body, and don't say anything because you don't want to make it bigger.",2],
  ["Notice it, feel it, and ask yourself: is this mine to fix, or is it theirs to feel?",3]]},
 {t:"You disagree with someone close to you about something that matters. You:", alt:"A woman speaking calmly and steadily at a table", o:[
  ["Soften it until it sounds like a question, or drop it entirely.",1],
  ["Say it once, get pushback, and decide it wasn't worth bringing up.",2],
  ["Say it, repeat it if you need to, and stay in your position without getting harsh.",3]]},
 {t:"A friend asks what you want to do this weekend. You:", alt:"Two friends on a sofa planning their weekend on a phone", o:[
  ["Say \"whatever you want\" because you genuinely don't know.",1],
  ["Have a preference but soften it in case theirs is different.",2],
  ["Know what you'd love, say it, and stay flexible if hers is different.",3]]},
 {t:"Someone you care about is disappointed in a choice you made. You:", alt:"A woman standing calm and steady while a friend looks disappointed", o:[
  ["Lose sleep, replay it, and quietly decide to make a different choice next time.",1],
  ["Feel guilty but try to talk yourself through it.",2],
  ["Feel the discomfort, hold your choice, and let them have their reaction without absorbing it.",3]]},
 {t:"\"What would I do this year if no one else's feelings were a factor?\"", alt:"A woman writing in a journal by a window, dreaming", o:[
  ["Go blank. You genuinely don't know.",1],
  ["Have a flicker of an answer and immediately feel selfish for having it.",2],
  ["Have a clear answer and you've already started doing pieces of it.",3]]},
 {t:"Looking back at the last five years, for whatever reason, your biggest decisions were made:", alt:"A woman at a fork in a park path, thinking about which way to go", o:[
  ["Mostly by accommodating what other people needed.",1],
  ["By trying to balance everyone's needs, with everyone else usually winning.",2],
  ["From a clear sense of what was right for you, even when it was hard.",3]]},
 {t:"In your closest relationship, who takes up more of the room — their career, opinions, moods, and needs, or yours?", alt:"A woman stretched out happily on a sofa among her own books and hobbies", o:[
  ["Theirs. By a wide margin. I have shrunk down to fit the space that's left.",1],
  ["Theirs, but I have started to notice it and quietly push back.",2],
  ["We take up roughly equal space, and on the weeks I take up more, neither of us treats that as a problem.",3]]},
 {t:"Someone close to you is upset with you, and you're not sure you did anything wrong. You:", alt:"A woman standing calm and kind, listening to an upset friend on a sofa", o:[
  ["Say sorry right away and work to smooth it over, even if you don't know what for.",1],
  ["Go quiet and wait for it to blow over.",2],
  ["Ask what's going on, listen, and own only the part that is yours.",3]]},
 {t:"You're about to say what you really think to someone who matters to you. You notice:", alt:"A woman at a cafe table taking a calm breath before she speaks", o:[
  ["The fear wins. You swallow it and say something safer.",1],
  ["Your heart pounds. You say a softer version, then worry about it after.",2],
  ["You feel the fear, and say it anyway, calmly.",3]]}
];
const R = [
 {min:9,max:14,label:"The Overshadowed Woman",headline:"9–14 · The overshadowed woman.",pic:"r1",alt:"A woman standing quietly at the edge of a party, half in shadow",
  text:"You have been reading rooms since you were a little girl, and shrinking yourself down to fit the space that's left. Many women learned early that being good meant being agreeable. Research links this pattern with higher rates of depression in women. It is also a pattern that can change.",
  support:"If you feel low most days, please talk to a therapist or your doctor."},
 {min:15,max:21,label:"In Transition",headline:"15–21 · In transition.",pic:"r2",alt:"A woman stepping out of a shadowy hallway into a warm, lit room",
  text:"You see the pattern. You don't fully trust yourself out of it yet. The most uncomfortable and most powerful range — the in-between."},
 {min:22,max:27,label:"The Woman in the Room",headline:"22–27 · The woman in the room.",pic:"r3",alt:"A woman laughing with friends at a dinner party, fully herself",
  text:"You know what you want. You stay in your position without getting harsh. You let other people have their reactions without absorbing them. Now the work is to keep it, and show it to the women and girls in your life."}
];

const WAITLIST = "https://womenneedconnection.com/you-do-you-ill-do-me-waitlist-opt-in-page-page";
const LET = ["A","B","C","D"];

/* ---------- screens ---------- */
const HALF = Math.ceil(Q.length/2);
const S = [{t:'intro'},{t:'hands'}];
Q.forEach((q,k)=>{ if(k===HALF) S.push({t:'half'}); S.push({t:'q',k}); });
S.push({t:'build'},{t:'email'},{t:'result'});

const answers = new Array(Q.length).fill(null);
let i = 0, hist = [], leadEmail = "", leadName = "";
const main = document.getElementById('main'), bar = document.getElementById('bar'),
      leaf = document.getElementById('leaf'), back = document.getElementById('back');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function go(n){ hist.push(i); i = n; render(); window.scrollTo(0,0); }
function next(){ go(i+1); }
back.onclick = () => { if(hist.length){ i = hist.pop(); render(); window.scrollTo(0,0); } };

/* scoring is unchanged from the live quiz: each answer carries the same points it always had */
function total(){ return Q.reduce((s,q,k)=> s + (answers[k]===null ? 0 : q.o[answers[k]][1]), 0); }
function band(){ const t = total(); return R.find(r => t>=r.min && t<=r.max) || R[R.length-1]; }

function render(){
  const s = S[i];
  bar.style.width = Math.round(i/(S.length-1)*100) + '%';
  leaf.style.transform = `scale(${1+i/(S.length-1)*.35}) rotate(${i*2}deg)`;
  back.hidden = (i===0 || s.t==='result');
  let h = '', cls = 'screen';

  if(s.t==='intro'){
    h = `<div class="eyebrow">${INTRO.eyebrow}</div>
      <h1>${INTRO.h1}</h1>
      <img class="pic-scene big-pic" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab70421749dec7ccce87.png" alt="${esc(INTRO.alt)}" width="240" height="180">
      <p class="lead">${INTRO.lead}</p>
      <p class="who">${INTRO.who}</p>
      <button class="btn" data-next>${INTRO.btn}</button>
      <p class="small">${INTRO.small}</p>`;
  }
  if(s.t==='hands'){
    h = `<img class="pic-scene hands-pic" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab59d3a37f5ae471f6e9.jpeg" alt="Dr. Kerry O'Reilly" width="200" height="200">
      <h2>You’re in <em>good hands</em></h2>
      <p class="lead">${HANDS}</p>
      <div class="creds">
        <div class="cred"><b>20+</b>years helping women and couples</div>
        <div class="cred"><b>${Q.length}</b>short questions</div>
        <div class="cred"><b>${R.length}</b>possible results</div></div>
      <p class="small">Written by Dr. Kerry O'Reilly, psychoanalyst and couples therapist.</p>
      <button class="btn" data-next>I’m ready</button>`;
  }
  if(s.t==='half'){
    h = `<img class="pic-scene" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f732.png" alt="A woman resting with her hand on her heart" width="220" height="165">
      <div class="eyebrow">Halfway there</div>
      <h2>Take one slow breath <em>out</em>.</h2>
      <p class="lead">There are no right answers here, only honest ones. ${Q.length-HALF} more to go.</p>
      <button class="btn" data-next>Keep going</button>`;
  }
  if(s.t==='q'){
    const q = Q[s.k];
    h = `<div class="eyebrow">Question ${s.k+1} of ${Q.length}</div>
      <h2>${esc(q.t)}</h2>
      <img class="pic-scene q-pic" src="${QIMG[s.k]}" alt="${esc(q.alt)}" width="200" height="150">
      <div class="opts" role="group" aria-label="Choose the answer most like you">
        ${q.o.map(([txt],n) => `<button class="tile${answers[s.k]===n?' was':''}" data-o="${n}"><span class="letter">${LET[n]}</span><span>${esc(txt)}</span></button>`).join('')}
      </div>
      <p class="small">Choose the answer that sounds most like you.</p>`;
  }
  if(s.t==='build'){
    h = `<h2>Reading your <em>answers</em></h2><p class="small">Based on your ${Q.length} answers</p>
      <div class="build">
        <div class="row"><span>Your score <small>out of ${MAX}</small></span><div class="track"><i style="background:var(--orange-soft)"></i></div></div>
      </div>
      <button class="btn" data-next id="cont" disabled>Continue</button>`;
  }
  if(s.t==='email'){
    h = `<img class="pic-scene" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f734.png" alt="A woman smiling as she opens a glowing envelope" width="220" height="165">
      <div class="eyebrow">Your result is ready</div>
      <h2>Where should I send <em>your result</em>?</h2>
      <p class="lead">${EMAIL_LEAD}</p>
      <form id="f" novalidate style="display:flex;flex-direction:column;align-items:center;gap:12px;width:100%">
        <input type="text" id="fn" placeholder="First name" autocomplete="given-name" required value="${esc(leadName)}">
        <input type="email" id="em" placeholder="you@example.com" autocomplete="email" required value="${esc(leadEmail)}">
        <p class="err" id="err" hidden>Please add your first name and check your email address.</p>
        <button class="btn" type="submit">Show me my result</button>
      </form>
      <p class="small">Your result is yours to keep. No spam, ever.</p>`;
  }
  if(s.t==='result'){
    cls += ' results';
    const t = total(), r = band();
    h = `<div class="eyebrow">Your result</div>
      <img class="pic-scene result-pic" src="${PIMG[r.pic]}" alt="${esc(r.alt)}" width="220" height="165">
      <h1>${esc(r.label)}</h1>
      <p class="lead">${r.text}</p>
      ${r.support ? `<p class="support">${r.support}</p>` : ''}

      <div class="card gauge">
        <h3>Your score</h3>
        <p class="num"><span id="bn">0</span><small> / ${MAX}</small></p>
        <div class="track5" style="background:${GRAD}"><span class="pin" id="pin"></span></div>
        <div class="ends"><span>${ENDS[0]}</span><span>${ENDS[1]}</span></div>
        <div class="bands">${R.map(b => `<div class="${b===r?'me':''}"><span>${esc(b.label)}</span><span>${b.min}–${b.max}</span></div>`).join('')}</div>
      </div>

      <div class="card">
        <h3>What this quiz looks at</h3>
        <p>${ABOUT}</p>
        <span class="credit">${CREDIT}</span>
      </div>

      <div style="text-align:center;margin:22px 0"><button class="btn" type="button" onclick="window.open(window.__wncURL)">Download my results PDF</button></div><p class="disc">This is a reflection, not a test or a diagnosis. The score ranges are a rough guide. If you ever feel unsafe at home, please talk to someone you trust or a professional.</p>

      <div class="cta">
        <h2>There’s more to <em>your story</em>.</h2>
        <p class="lead">Your pattern made sense once. It doesn’t have to run your life now. Dr. O'Reilly offers a 12-week live course for women who have gone quiet, lost confidence, or find it hard to stand up for themselves, and are ready to become who they are meant to be.</p>
        <p class="lead">Get on the waiting list, and as soon as the course reopens, you’ll be the first to know.</p>
        <a class="btn" href="${WAITLIST}" target="_blank" rel="noopener">Yes, I want to be on your waiting list</a>
        <a class="btn ghost" href="https://womenneedconnection.com" target="_blank" rel="noopener">I’m not ready for that, but I’d like to learn more</a>
      </div>`;
  }

  main.innerHTML = `<section class="${cls}">${h}</section>`;
  wire(s);
}

function wire(s){
  main.querySelectorAll('[data-next]').forEach(b => b.onclick = next);
  main.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    main.querySelectorAll('[data-o]').forEach(x => x.classList.remove('on','was'));
    b.classList.add('on'); answers[s.k] = +b.dataset.o;
    setTimeout(next, 300);
  });
  if(s.t==='build'){
    const pct = Math.round((total()-MIN)/(MAX-MIN)*100);
    const el = main.querySelector('.build .track i');
    setTimeout(() => el.style.width = Math.max(6,pct) + '%', 250);
    setTimeout(() => { const c = document.getElementById('cont'); c.disabled = false; c.focus({preventScroll:true}); }, 1500);
  }
  if(s.t==='email'){
    const f = document.getElementById('f'), em = document.getElementById('em'), fn = document.getElementById('fn'), err = document.getElementById('err');
    f.onsubmit = e => {
      e.preventDefault();
      const v = em.value.trim(), n = fn.value.trim();
      if(!n || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ err.hidden = false; (n?em:fn).focus(); return; }
      leadEmail = v; leadName = n; submitLead(); next();
    };
  }
  if(s.t==='result'){
    const t = total(), pct = Math.round((t-MIN)/(MAX-MIN)*100);
    requestAnimationFrame(() => setTimeout(() => {
      document.getElementById('pin').style.left = pct + '%';
      const bn = document.getElementById('bn'); const t0 = performance.now();
      const tick = now => { const k = Math.min(1,(now-t0)/1400); bn.textContent = Math.round(t*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, 150));
  }
}

/* sends the same fields the old quiz sent, so any follow-up emails keep working */
function submitLead(){
  if(PREVIEW) return;
  const r = band(); window.__wncURL='https://womenneedconnection.com/your-results?q=wr&r='+encodeURIComponent(String(r.label).toLowerCase().split(String.fromCharCode(8217)).join('').split("'").join('').split(' ').join('-'))+'&s='+total()+'&n='+encodeURIComponent(leadName||'');
  fetch(WEBHOOK, {method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({first_name:leadName, email:leadEmail, score:total(), result_label:r.label, result_headline:r.headline, results_link:window.__wncURL||""})}).catch(console.error);
}

render();
})();