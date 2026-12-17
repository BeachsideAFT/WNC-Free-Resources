(function(){var R=document.getElementById('wnc-quiz');if(!R)return;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600&display=swap';document.head.appendChild(l);var st=document.createElement('style');st.textContent=":root{--plum:#1f1d2a;--plum-raised:#2c2939;--plum-line:#433f55;--cream:#fefbf6;--text:#e9e7f7;--quiet:#b9b4cc;--orange:#ff6d4d;--orange-soft:#ff8a6e;--green:#8cb731;--tile-on:#fefbf6;--ink:#2b2b2b;--serif:\"Playfair Display\",Georgia,serif;--sans:Inter,\"Helvetica Neue\",Arial,sans-serif;color-scheme:dark}*,*::before,*::after{box-sizing:border-box}html,body{height:100%}body{background:var(--plum);color:var(--text);font-family:var(--sans);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}.app{min-height:100%;display:flex;flex-direction:column;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}.top{width:100%;max-width:480px;margin:0 auto;padding-block:14px 6px;display:grid;grid-template-columns:40px 1fr 40px;align-items:center;gap:10px}.back{width:40px;height:40px;border:0;background:none;color:var(--quiet);font-size:22px;cursor:pointer;border-radius:50%}.back:hover{background:var(--plum-raised);color:var(--cream)}.back:focus-visible,.btn:focus-visible,.tile:focus-visible,.dot:focus-visible,input:focus-visible{outline:2px solid var(--orange-soft);outline-offset:3px}.bar{height:6px;background:var(--plum-raised);border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:var(--green);border-radius:99px;transition:width .5s ease}.leaf{width:32px;height:32px;justify-self:end;transition:transform .5s ease}main{flex:1;width:100%;max-width:480px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding-block:18px 32px;gap:22px}.screen{display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;animation:in .45s ease both}@keyframes in{from{opacity:.0;transform:translateY(10px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.screen{animation:none}.bar i,.leaf{transition:none}}.eyebrow{font-size:13px;letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft);font-weight:500}h1,h2{font-family:var(--serif);font-weight:400;color:var(--cream);letter-spacing:-.015em;line-height:1.12;text-wrap:balance;margin:0}h1{font-size:clamp(28px,6vw,34px)}h2{font-size:clamp(24px,5vw,30px)}h1 em,h2 em{color:var(--orange-soft);font-style:italic}.lead{max-width:30em;color:var(--text);margin:0;text-wrap:pretty}.small{font-size:14px;color:var(--quiet);margin:0}.btn{appearance:none;border:0;background:var(--orange);color:var(--ink);font:600 16px var(--sans);letter-spacing:.5px;padding:17px 34px;border-radius:12px;cursor:pointer;width:100%;max-width:340px;box-shadow:0 8px 22px rgba(0,0,0,.28);transition:transform .15s}.btn:hover{transform:translateY(-1px)}.btn.ghost{background:transparent;color:var(--orange);box-shadow:inset 0 0 0 1.5px var(--orange);margin-top:12px}a.btn{display:block;text-decoration:none;text-align:center;box-sizing:border-box}.after{display:flex;flex-direction:column;align-items:center;gap:16px;width:100%}.btn[disabled]{opacity:.35;cursor:default;transform:none}.tiles{display:grid;gap:12px;width:100%}.tiles.two{grid-template-columns:1fr 1fr}.tile{appearance:none;display:flex;align-items:center;gap:14px;text-align:left;width:100%;background:var(--plum-raised);color:var(--text);border:1px solid var(--plum-line);border-radius:14px;padding:16px 18px;font:400 16px/1.4 var(--sans);cursor:pointer;transition:background .15s,border-color .15s,transform .15s}.tile:hover{border-color:var(--quiet);transform:translateY(-1px)}.tile.pic{flex-direction:column;justify-content:center;text-align:center;padding:20px 12px;min-height:150px;gap:10px;font-size:15px}.tile svg{flex:none}.tile.on{background:var(--tile-on);color:var(--ink);border-color:var(--tile-on)}.check{flex:none;width:22px;height:22px;border-radius:6px;border:1.5px solid var(--quiet);display:grid;place-items:center}.tile.on .check{background:var(--orange);border-color:var(--orange)}.tile.on .check::after{content:\"\";width:9px;height:5px;border:2px solid var(--ink);border-top:0;border-right:0;transform:rotate(-45deg) translate(1px,-1px)}.quote{margin-top:16px;background:var(--cream);color:var(--ink);border-radius:16px;padding:26px 24px 22px;max-width:380px;width:100%;position:relative;font-family:var(--serif);font-style:italic;font-size:21px;line-height:1.35}.quote::before{content:\"\\201C\";position:absolute;top:-30px;left:18px;font:400 72px/1 var(--serif);color:var(--orange-soft)}.scale{display:flex;gap:10px;justify-content:center}.dot{width:52px;height:52px;border-radius:12px;border:1px solid var(--plum-line);background:var(--plum-raised);color:var(--cream);font:600 18px var(--sans);cursor:pointer}.dot:hover{border-color:var(--quiet)}.dot.on{background:var(--cream);color:var(--ink)}.ends{display:flex;justify-content:space-between;width:100%;max-width:300px;font-size:13px;color:var(--quiet)}.creds{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}.cred{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;color:var(--quiet)}.cred b{font:400 24px var(--serif);color:var(--cream)}.card{background:var(--plum-raised);border:1px solid var(--plum-line);border-radius:16px;padding:20px 22px;text-align:left;width:100%}.card h3{margin:0 0 10px;font:500 13px var(--sans);letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft)}.card ul{margin:0;padding-left:20px;display:grid;gap:6px}.card p{margin:0}.belief{font-family:var(--serif);font-style:italic;font-size:20px;color:var(--cream);line-height:1.35}.build{display:grid;gap:16px;width:100%;text-align:left}.build .row{display:grid;gap:6px}.build .row span{display:flex;justify-content:space-between;font-size:14px}.build .row small{color:var(--quiet)}.build .track{height:6px;border-radius:99px;background:var(--plum-raised);overflow:hidden}.build .track i{display:block;height:100%;width:0;border-radius:99px;transition:width 1.1s ease}input[type=email],#fn{width:100%;max-width:360px;padding:16px 18px;border-radius:12px;border:1px solid var(--plum-line);background:var(--cream);color:var(--ink);font:400 16px var(--sans)}.sample{font-size:12px;color:var(--quiet);text-align:center;padding-block:4px 14px}.fig{display:block;flex:none;overflow:visible}.tile .fig{width:76px;height:57px}.hero{width:170px;max-width:55%;height:auto;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:bob 4s ease-in-out infinite}.pic-scene{width:220px;max-width:100%;height:auto;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:rise .6s ease both}.ans{width:88px;height:66px;object-fit:cover;border-radius:10px;flex:none}.girls{display:flex;justify-content:center;gap:10px;width:100%}.girls img{width:clamp(64px,20vw,92px);aspect-ratio:3/4;object-fit:cover;border-radius:18px;box-shadow:0 8px 20px rgba(0,0,0,.35);animation:bob 3.6s ease-in-out infinite}.girls.two img{width:clamp(110px,34vw,150px)}.gf{margin:0;display:flex;flex-direction:column;align-items:center;gap:6px}.gf figcaption{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.8}.garrow{align-self:center;display:flex;color:#ff7a59;margin-bottom:22px}.garrow svg{width:30px;height:30px}.girls img:nth-child(2){animation-delay:.5s}.girls img:nth-child(3){animation-delay:1s}.girls img:nth-child(4){animation-delay:1.5s}@media (prefers-reduced-motion:reduce){.girls img{animation:none}}@keyframes rise{from{opacity:.4;transform:scale(.96)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.hero,.pic-scene{animation:none}}.tile span:last-child{min-width:0}.scene{width:210px;height:auto;max-width:100%;aspect-ratio:200/110}.fo{fill:var(--orange-soft)}.fl{fill:var(--quiet)}.fg{fill:var(--green)}.fc{fill:var(--cream)}.so{stroke:var(--orange-soft)}.sl{stroke:var(--quiet)}.sc{stroke:var(--cream)}.ln{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.tile.on .fc{fill:var(--ink)}.tile.on .sc{stroke:var(--ink)}.tile.on .fl{fill:#8a84a3}.tile.on .sl{stroke:#8a84a3}.fig .a{transform-box:fill-box;transform-origin:50% 100%}.a-bob{animation:bob 2.4s ease-in-out infinite}.a-droop{animation:droop 3s ease-in-out infinite}.fig .a-pulse{animation:pulse 1.8s ease-in-out infinite;transform-origin:50% 50%}.fig .a-wag{animation:wag 1.2s ease-in-out infinite;transform-origin:0% 50%}.a-shrink{animation:shrink 2.6s ease-in-out infinite}.a-toss{animation:toss 1.4s ease-in-out infinite}.a-fade{animation:fade 3s ease-in-out infinite}.a-away{animation:away 3.2s ease-in-out infinite}.a-drop{animation:drop 1.6s linear infinite}.a-drift{animation:drift 4s ease-in-out infinite}.fig .a-spin{animation:spin 4s linear infinite;transform-origin:50% 50%}.a-sway{animation:sway 2.8s ease-in-out infinite}.a-blink{animation:blink 2.4s ease-in-out infinite}.a-shake{animation:shake .5s ease-in-out infinite}.a-reach{animation:reach 3s ease-in-out infinite}.a-wave1{animation:wave1 3s ease-in-out infinite}.a-wave2{animation:wave2 3s ease-in-out infinite}.tile.pic svg{animation:bob 3.2s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-3px)}}@keyframes droop{0%,30%,100%{transform:none}50%,80%{transform:translateY(2.5px) rotate(8deg)}}@keyframes pulse{50%{transform:scale(1.25)}}@keyframes wag{50%{transform:rotate(14deg)}}@keyframes shrink{50%{transform:scale(.88)}}@keyframes toss{50%{transform:translateY(-10px)}}@keyframes fade{0%,25%,100%{opacity:1}55%,80%{opacity:.12}}@keyframes away{0%,20%,100%{transform:none}55%,80%{transform:translateX(8px)}}@keyframes drop{0%{transform:translateY(-4px);opacity:0}20%{opacity:1}100%{transform:translateY(9px);opacity:0}}@keyframes drift{50%{transform:translateX(5px)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes sway{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}@keyframes blink{0%,100%{opacity:.15}40%,70%{opacity:1}}@keyframes shake{50%{transform:translateX(2px)}}@keyframes reach{0%,20%,100%{transform:none}50%,70%{transform:translateX(-10px)}}@keyframes wave1{0%,20%,100%{opacity:1}50%,80%{opacity:0}}@keyframes wave2{0%,20%,100%{opacity:0}50%,80%{opacity:1}}@media (prefers-reduced-motion:reduce){.fig *,.tile.pic svg{animation:none!important}.a-wave1{opacity:0}.a-wave2{opacity:1}}@media (max-height:960px){main{padding-block:8px 12px;gap:12px}.screen{gap:12px}.pic-scene{width:180px}.hero{width:140px}.tile{padding:10px 14px}.tiles{gap:8px}.ans{width:64px;height:48px}.card{padding:10px 14px;font-size:14.5px;line-height:1.45}.card h3{margin-bottom:5px}.card ul{gap:2px}.result-pic{width:110px}.sample{padding-block:2px 8px}}@media (max-height:700px){h1{font-size:28px}h2{font-size:23px}.lead{font-size:15px;line-height:1.5}.pic-scene{width:150px}.hero{width:110px}.btn{padding:13px 24px}.tile{padding:8px 12px;font-size:15px}.tile.pic{min-height:110px;padding:12px 8px}.tile.pic svg{width:40px;height:40px}.ans{width:56px;height:42px}.creds{gap:8px}.cred{font-size:12px;gap:2px}.cred b{font-size:20px}.card{font-size:14px;line-height:1.45}.belief{font-size:17px}.result-pic{width:120px}.top{padding-block:8px 2px}}@media (max-height:800px){.result-pic{width:110px}.card{padding:9px 14px;font-size:14px;line-height:1.4}.card h3{font-size:12px;margin-bottom:4px}.belief{font-size:16px}.hands-pic{width:120px}.creds .cred{font-size:12px}.multi-pic{width:140px}}@media (max-height:700px){.result-pic{width:90px}.hands-pic{width:100px}.multi-pic{width:120px}.sample{font-size:11px}}@media (max-height:720px){.result-pic{width:76px}.card{padding:7px 12px;font-size:13.5px;line-height:1.38}.card ul{gap:0}.screen{gap:9px}main{padding-block:4px 8px}}.back[hidden]{display:block;visibility:hidden}.q-quote{margin-top:22px}.q-pic{width:200px}@media (max-height:800px){.q-pic{width:150px}}@media (max-height:700px){.q-pic{width:110px}}.scale5{display:grid;gap:10px;width:100%}.scale5 .tile{justify-content:flex-start;padding:14px 18px}.dotmark{flex:none;width:22px;height:22px;border-radius:50%;border:1.5px solid var(--quiet);display:grid;place-items:center}.tile.on .dotmark{background:var(--orange);border-color:var(--orange)}.tile.on .dotmark::after{content:\"\";width:8px;height:8px;border-radius:50%;background:var(--ink)}.tile.was{border-color:var(--orange-soft)}.gauge{width:100%;text-align:center}.gauge .num{font:400 64px/1 var(--serif);color:var(--cream);margin:4px 0 2px}.gauge .num small{font-size:20px;color:var(--quiet)}.track5{position:relative;height:12px;border-radius:99px;background:linear-gradient(90deg,#ff8a6e 0%,#f0a64a 45%,#8cb731 100%);margin:16px 4px 8px}.pin{position:absolute;top:50%;width:24px;height:24px;border-radius:50%;background:var(--cream);border:4px solid var(--plum);box-shadow:0 0 0 2px var(--cream);transform:translate(-50%,-50%);left:0;transition:left 1.4s cubic-bezier(.2,.8,.2,1)}.gauge .ends{max-width:none;margin:0 auto}.dim{display:grid;gap:4px;margin-top:14px}.dim:first-of-type{margin-top:4px}.dim .row1,.dim .row2{display:flex;justify-content:space-between;gap:10px}.dim .row1 b{font-weight:600;color:var(--cream)}.dim .row2{font-size:13.5px;color:var(--quiet)}.dim .trk{height:8px;border-radius:99px;background:var(--plum);overflow:hidden}.dim .trk i{display:block;height:100%;width:0;border-radius:99px;transition:width 1.2s ease}.note{font-size:14px;color:var(--quiet);margin-top:12px!important}.note em{color:var(--text);font-style:normal;font-weight:600}.card li strong{color:var(--cream);font-weight:600}.card ul.needs{padding-left:18px;gap:10px}.card .q{font-family:var(--serif);font-style:italic;color:var(--cream);font-size:19px}.credit{display:block;font-size:13px;color:var(--quiet);margin-top:10px}.disc{font-size:13px;color:var(--quiet);text-align:left;margin:0;border-left:2px solid var(--plum-line);padding-left:12px}.cta{background:linear-gradient(180deg,#2c2939,#262333);border:1px solid var(--plum-line);border-radius:18px;padding:26px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.cta .prog{font:400 26px/1.15 var(--serif);color:var(--cream);margin:0}.cta .prog sup{font-size:.45em;vertical-align:top;position:relative;top:.35em}.cta .meta{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--green);font-weight:600;margin:0}.printbtn{appearance:none;background:none;border:0;color:var(--quiet);font:500 14px var(--sans);text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:6px}.printbtn:hover{color:var(--cream)}.err{color:#ff8a6e;font-size:14px;margin:0}.big-pic{width:240px}@media (max-height:800px){.big-pic{width:190px}.gauge .num{font-size:52px}}@media (max-height:700px){.big-pic{width:150px}.scale5 .tile{padding:10px 14px}.scale5{gap:7px}.q-quote{font-size:18px;padding:20px 18px 16px}}.results .result-pic{width:220px!important}.results .card{padding:18px 20px!important;font-size:15px!important;line-height:1.55!important}.results .card ul{gap:10px!important}.results .card h3{margin-bottom:10px!important;font-size:13px!important}.results.screen{gap:18px!important}@media print{body{background:#fff;color:#2b2b2b}.top,.printbtn,.cta .btn,.cta .ghost{display:none!important}.card,.cta{background:#fff!important;border-color:#ccc!important}h1,h2,.gauge .num,.card .q,.dim .row1 b,.card li strong,.cta .prog{color:#2b2b2b!important}.lead,.disc,.dim .row2,.note,.credit{color:#444!important}.dim .trk{background:#eee}.pic-scene{box-shadow:none;animation:none}.printonly{display:block!important}}.printonly{display:none}";document.head.appendChild(st);R.innerHTML="<div class=\"app\">\n  <div class=\"top\">\n    <button class=\"back\" id=\"back\" aria-label=\"Go back\" hidden>&#8249;</button>\n    <div class=\"bar\" aria-hidden=\"true\"><i id=\"bar\"></i></div>\n    <img class=\"leaf\" id=\"leaf\" alt=\"Women Need Connection\" src=\"https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab491ca1c60e4d8077c1.png\">\n  </div>\n  <main id=\"main\" aria-live=\"polite\"></main>\n</div>";const QIMG=["https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7ca18bc04b9aac4d8f.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7cbd36322ae237ce94.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7c1dee4a7aa10db9e4.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab85bd36322ae237cf9d.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab85bd36322ae237cf8e.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab851dee4a7aa10dbaf1.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab85d3a37f5ae471fcc5.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab851dee4a7aa10dbaf7.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab85bd36322ae237cf9e.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab86d3a37f5ae471fcd9.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab86bd36322ae237cfcd.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab86421749dec7ccd278.png"];const PIMG={"intro": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab86bd36322ae237cfd3.png", "calm": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f732.png", "wound": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab86a0f7dd9c0a81da0d.png", "shut": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab86fbdd54a827c1e7b0.png", "swing": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab87fbdd54a827c1e7cc.png", "email": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f734.png"};

const PREVIEW = false;

const STATEMENTS = [
 {t:"When someone close to me disagrees, I can stay calm and still say what I think.",d:0},
 {t:"Before I bring something up, my heart races or my thoughts start to spin.",d:1},
 {t:"When things get tense, I go quiet or numb, and the words just leave me.",d:2},
 {t:"There are people I feel safe with, where I can just be myself.",d:0},
 {t:"I watch the other person’s face and mood to see if it’s safe to talk.",d:1},
 {t:"When there’s conflict, I shut down and go along — it feels easier than pushing back.",d:2},
 {t:"After a hard talk, I calm down pretty fast and feel close to them again.",d:0},
 {t:"A small thing — a look, a sigh, a short text — can put me on edge fast.",d:1},
 {t:"During a fight, I feel far away, like I’m watching myself from outside.",d:2},
 {t:"Most days I feel calm in my body. I can feel my breath and my feet on the floor.",d:0},
 {t:"Even when things are fine, part of me stays tense, waiting for something to go wrong.",d:1},
 {t:"Lately I’ve lost touch with what I really want or feel. I just go along.",d:2}
];
const QALT = [
 "Two friends at a kitchen table, one calmly answering the other",
 "A woman outside a closed door, hand on her chest, thoughts racing",
 "A woman gone quiet at the dinner table as her words drift away",
 "Three women laughing together on a cozy sofa",
 "A woman peeking around a doorway to check someone's mood",
 "A woman nodding along with a small forced smile",
 "A woman hugging someone, relieved and close again",
 "A woman tensing up as she reads a short text",
 "A woman with a faraway look, as if her mind has drifted off",
 "A woman standing barefoot, breathing slowly with a hand on her belly",
 "An Asian woman with tea on the sofa, still braced and watchful",
 "An elegant blonde woman looking into a foggy mirror at a blurry reflection"
];
const SCALE = [["Very true for me",5],["A little true",4],["In between",3],["Not really true",2],["Not true for me",1]];
const DIMS = [
 {name:"Calm and connected",clin:"Your body’s safe mode",good:true},
 {name:"Wound up",clin:"Your body’s alarm (worry) mode",good:false},
 {name:"Shut down and quiet",clin:"Your body’s freeze mode",good:false}
];
const PROFILES = {
 anchored:{name:"You’re Mostly Calm",pic:"calm",alt:"A woman resting with her eyes closed and her hand on her heart",
  write:"Your body finds its way back to safe more often than not. You feel the worry rise — and you can also come back down, stay present, and still speak up. That doesn’t mean life is easy. It means you have a calm home base to build on. Now the goal is to make that calm stronger, so it holds even when things get hard.",
  needs:["<strong>Protect what calms you.</strong> Notice the people and places where you can finally relax. Get more of them, on purpose. That safe feeling is your medicine.",
   "<strong>Catch it early.</strong> You already bounce back well. Practice noticing the very first sign that you’re getting tense or going quiet, so you can act before it takes over.",
   "<strong>Stretch a little.</strong> Speak up on slightly harder things, with people you trust. Your body learns that staying open is safe."]},
 brace:{name:"You’re Wound Up",pic:"wound",alt:"A woman hugging herself, with worried thoughts swirling around her",
  write:"Your body spends a lot of time on high alert. You scan, you worry, you wait for the next problem. Your heart races. Your mind spins. This is the wound-up state. It’s not you being “too much.” It’s a body working overtime to keep you safe. The goal is to help it burn off that stress and come back down to calm.",
  needs:["<strong>Move first, talk second.</strong> Worry is energy with nowhere to go. Move it out — a quick walk, a good stretch, a long slow breath out — before you try to speak.",
   "<strong>Come back to your body.</strong> When you catch yourself reading their mood, feel your feet, feel your breath, hold something solid. It tells your body the danger is handled. You can relax.",
   "<strong>Borrow calm.</strong> Your body settles fastest next to a calm one. Before a hard talk, call a warm, safe friend and let their calm rub off on you.",
   "<strong>Take small steps.</strong> You don’t need one big brave talk. Say one true thing. See how your body feels. Let it learn that speaking up is safe."]},
 vanish:{name:"You Shut Down",pic:"shut",alt:"A woman curled up in a chair, hugging her knees and looking down",
  write:"When things get tense, your body drops down. It goes quiet, foggy, numb. The words leave. You go along. You disappear. This is the shut-down state — the oldest way your body has to protect you. It’s why “just speak up” never works. You can’t reach your voice when your body has gone offline. The goal is to gently bring you back up.",
  needs:["<strong>Move before you speak.</strong> Shutting down is your body slowing way down. Turn it around with gentle movement — stand up, walk, stretch, feel your feet. A moving body can’t fully shut down.",
   "<strong>Stay in your body.</strong> When you feel yourself drifting away in a fight, plant your feet, press your hand on something solid, take one real breath. Coming back to your body brings back your voice.",
   "<strong>Find your voice where it’s safe first.</strong> Not in the hardest relationship. With the friend who lights up when you talk. Being heard there teaches your body that being seen is safe.",
   "<strong>Go slow and be kind.</strong> Don’t force it — forcing makes you shut down harder. One small true thing, then rest. Stop when it’s enough. That’s how you come back."]},
 swing:{name:"You Swing Back and Forth",pic:"swing",alt:"A woman balancing on a seesaw between storm clouds and mist",
  write:"Your body swings between two ways of coping: wound up, then shut down. You worry and scan and spin — and then, when it’s too much, you go quiet and numb. Racing, then crashing. This is one of the most tiring patterns to live in. It’s also one of the most common for women who’ve gone quiet. The goal isn’t to pick a side. It’s to build the calm middle where you can stay.",
  needs:["<strong>Aim for the middle.</strong> Your body knows both extremes well. Healing is small, gentle steps between a little energy and a little calm — never too much at once — until the middle grows.",
   "<strong>Ground yourself first, every time.</strong> Wound up or numb, start the same way: feet on the floor, one slow breath out, one thing you can feel. That’s your way back to calm.",
   "<strong>Get calm before you talk.</strong> Don’t have the hard talk while racing or crashing. Steady yourself next to a safe person first.",
   "<strong>Small steps, real limits.</strong> Say one true thing. Notice your body. Stop when it says enough. Little by little, the swings get smaller."]}
};
const WAITLIST = "https://womenneedconnection.com/you-do-you-ill-do-me-waitlist-opt-in-page-page";
const WEBHOOK = "https://services.leadconnectorhq.com/hooks/Hf8xY4cnAxgIAUuAS3v9/webhook-trigger/a21e6903-b3c2-45ea-b406-21e857f87371";

const S = [{t:'intro'},{t:'hands'}];
STATEMENTS.forEach((s,k)=>{ if(k===6) S.push({t:'half'}); S.push({t:'q',k}); });
S.push({t:'build'},{t:'email'},{t:'result'});

const answers = new Array(STATEMENTS.length).fill(0);
let i = 0, hist = [], leadEmail = "";
try{ const pe = new URLSearchParams(location.search).get('email'); if(pe) leadEmail = pe; }catch(e){}

const main = document.getElementById('main'), bar = document.getElementById('bar'),
      leaf = document.getElementById('leaf'), back = document.getElementById('back');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function go(n){ hist.push(i); i = n; render(); window.scrollTo(0,0); }
function next(){ go(i+1); }
back.onclick = () => { if(hist.length){ i = hist.pop(); render(); window.scrollTo(0,0); } };

function scoreIt(){
  const raw = [0,0,0];
  STATEMENTS.forEach((st,k) => raw[st.d] += answers[k]);
  const pct = raw.map(r => Math.round((r-4)/16*100));
  const [pV,pS,pD] = pct;
  let baro = Math.round((pV + (100-pS) + (100-pD))/3);
  baro = Math.max(0, Math.min(100, baro));
  let key;
  if(pV>=pS && pV>=pD && baro>=65) key = "anchored";
  else if(pS>=55 && pD>=55 && Math.abs(pS-pD)<=15) key = "swing";
  else if(pS>=pD) key = "brace";
  else key = "vanish";
  return {pct, baro, key};
}

const GREEN="#8cb731", AMBER="#f0a64a", CORAL="#ff8a6e";
function calmLevel(p){ return p>=67?["Strong",GREEN]:p>=34?["Some",AMBER]:["Low",CORAL]; }
function threatLevel(p){ return p<=33?["Low",GREEN]:p<=66?["Some",AMBER]:["High",CORAL]; }

function render(){
  const s = S[i];
  bar.style.width = Math.round(i/(S.length-1)*100) + '%';
  leaf.style.transform = `scale(${1+i/(S.length-1)*.35}) rotate(${i*2}deg)`;
  back.hidden = (i===0 || s.t==='result');
  let h = '', cls = 'screen';

  if(s.t==='intro'){
    h = `<div class="eyebrow">Free &middot; 3-minute check</div>
      <h1>Find out why you feel <em>anxious</em> in your relationship.</h1>
      <img class="pic-scene big-pic" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab86bd36322ae237cfd3.png" alt="A woman on her sofa, looking at her phone with a worried face" width="240" height="180">
      <p class="lead">You have it together at work. People count on you. You’re the calm, capable one. But with the person closest to you, something shifts. One look, one sigh, one change in their voice — and your whole body is suddenly on alert.</p>
      <button class="btn" data-next>Start the check</button>
      <p class="small">12 questions &middot; about 3 minutes &middot; no right answers — just what’s true for you.</p>`;
  }
  if(s.t==='hands'){
    h = `<img class="pic-scene hands-pic" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab59d3a37f5ae471f6e9.jpeg" alt="Dr. Kerry O'Reilly" width="200" height="200">
      <h2>That’s not weakness. It’s a <em>signal</em>.</h2>
      <p class="lead">It’s anxiety — and anxiety is a signal. It’s your body saying, “I don’t feel safe yet.” When your body senses danger, it protects you. Sometimes it revs up. Sometimes it goes still.</p>
      <p class="lead">This quick check reads that signal. It shows you what your body does when it doesn’t feel safe — and the gentle first steps to help it feel calm and safe again.</p>
      <div class="creds">
        <div class="cred"><b>20+</b>years helping women and couples</div>
        <div class="cred"><b>12</b>short questions</div>
        <div class="cred"><b>3</b>ways your body protects you</div></div>
      <p class="small">Written by Dr. Kerry O'Reilly, psychoanalyst and couples therapist.</p>
      <button class="btn" data-next>I’m ready</button>`;
  }
  if(s.t==='half'){
    h = `<img class="pic-scene" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f732.png" alt="A woman resting with her hand on her heart" width="220" height="165">
      <div class="eyebrow">Halfway there</div>
      <h2>Take one slow breath <em>out</em>.</h2>
      <p class="lead">Feel your feet on the floor. You’re doing something kind for yourself just by noticing. Six more to go.</p>
      <button class="btn" data-next>Keep going</button>`;
  }
  if(s.t==='q'){
    const st = STATEMENTS[s.k];
    h = `<div class="eyebrow">Question ${s.k+1} of ${STATEMENTS.length}</div>
      <h2>How true is this <em>for you</em>?</h2>
      <img class="pic-scene q-pic" src="${QIMG[s.k]}" alt="${esc(QALT[s.k])}" width="200" height="150">
      <div class="quote q-quote">${esc(st.t)}</div>
      <div class="scale5" role="group" aria-label="How true is this for you">
        ${SCALE.map(([l,v]) => `<button class="tile${answers[s.k]===v?' was':''}" data-v="${v}"><span class="dotmark"></span><span>${esc(l)}</span></button>`).join('')}
      </div>`;
  }
  if(s.t==='build'){
    h = `<h2>Reading your body’s <em>signals</em></h2><p class="small">Based on your 12 answers</p>
      <div class="build">
        <div class="row"><span>Calm and connected <small>your safe mode</small></span><div class="track"><i style="background:var(--green)"></i></div></div>
        <div class="row"><span>Wound up <small>your alarm mode</small></span><div class="track"><i style="background:var(--orange-soft)"></i></div></div>
        <div class="row"><span>Shut down and quiet <small>your freeze mode</small></span><div class="track"><i style="background:var(--quiet)"></i></div></div>
        <div class="row"><span>Your safety score <small>0 to 100</small></span><div class="track"><i style="background:var(--cream)"></i></div></div>
      </div>
      <button class="btn" data-next id="cont" disabled>Continue</button>`;
  }
  if(s.t==='email'){
    h = `<img class="pic-scene" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f734.png" alt="A woman smiling as she opens a glowing envelope" width="220" height="165">
      <div class="eyebrow">Your results are ready</div>
      <h2>Where should I send <em>your results</em>?</h2>
      <p class="lead">Type your email and I’ll show you your safety score, what it means, and the gentle next steps to help your body feel safe enough to be seen, heard, and valued again.</p>
      <form id="f" novalidate style="display:flex;flex-direction:column;align-items:center;gap:12px;width:100%">
        <label for="fn" class="small">Your first name</label><input type="text" id="fn" placeholder="First name" autocomplete="given-name" required><label for="em" class="small">Your email</label>
        <input type="email" id="em" placeholder="you@example.com" autocomplete="email" required value="${esc(leadEmail)}">
        <p class="err" id="err" hidden>Please check your email address.</p>
        <button class="btn" type="submit">Show me my results</button>
      </form>
      <p class="small">Your results are yours to keep. No spam, ever.</p>`;
  }
  if(s.t==='result'){
    cls += ' results';
    const r = scoreIt(), p = PROFILES[r.key];
    const bt = r.baro>=70 ? "Your body finds safety pretty easily right now. That’s a strong place to build from."
             : r.baro>=45 ? "You move in and out of safety. Fear wins more often than it should. This can change."
             : "Your body rarely feels safe right now. That’s not weakness. It’s a body that has been working hard to keep you safe.";
    h = `<div class="eyebrow">Your results</div>
      <img class="pic-scene result-pic" src="${PIMG[p.pic]}" alt="${esc(p.alt)}" width="220" height="165">
      <h1>${esc(p.name)}</h1>
      <p class="lead">${p.write}</p>

      <div class="card gauge">
        <h3>Your safety score</h3>
        <p class="num"><span id="bn">0</span><small> / 100</small></p>
        <div class="track5"><span class="pin" id="pin"></span></div>
        <div class="ends"><span>On guard</span><span>Calm &amp; safe</span></div>
        <p style="margin-top:14px">${bt}</p>
      </div>

      <div class="card">
        <h3>Where your body spends its time</h3>
        ${DIMS.map((d,k) => { const lv = d.good ? calmLevel(r.pct[k]) : threatLevel(r.pct[k]);
          return `<div class="dim"><div class="row1"><b>${d.name}</b><span style="color:${lv[1]};font-weight:600">${lv[0]}</span></div>
            <div class="row2"><span>${d.clin}</span><span>${r.pct[k]}%</span></div>
            <div class="trk"><i data-w="${r.pct[k]}" style="background:${lv[1]}"></i></div></div>`; }).join('')}
        <p class="note">A higher <em>Calm</em> score is the goal. A higher <em>Wound up</em> or <em>Shut down</em> score just shows how the stress is showing up in your body right now.</p>
      </div>

      <div class="card">
        <h3>What your body needs next</h3>
        <ul class="needs">${p.needs.map(n => `<li>${n}</li>`).join('')}</ul>
      </div>

      <div class="card">
        <h3>What this check measures</h3>
        <p>Under everything, your body is always asking one quiet question: <span class="q">Am I safe?</span></p>
        <p style="margin-top:10px">When it feels safe, you can think clearly, speak up, and stay close to people. When it feels unsafe, it protects you — by revving up, or by going quiet. Going quiet is not weakness. It’s a smart way your body learned to keep you safe. And it can change. Sometimes these mix — like when you keep the peace by going along. That’s normal too.</p>
        <p style="margin-top:10px">This check uses your worry as a clue to how safe your body feels.</p>
        <span class="credit">Based on the work of Dr. Stephen Porges (Polyvagal Theory), Dr. Dan Siegel (the Window of Tolerance, UCLA), and Dr. Peter Levine (Somatic Experiencing).</span>
      </div>

      <button class="btn" id="print" style="display:block;margin:22px auto">Save my results (PDF)</button>

      <p class="disc">This check is a way to understand yourself. It is not a medical test or a diagnosis. If going quiet at home ever turns into feeling controlled or unsafe, that is more than a stress pattern — please talk to someone you trust or a professional.</p>

      <div class="cta">
        <h2>There’s more to <em>your story</em>.</h2>
        <p class="lead">Your pattern made sense once. It doesn’t have to run your life now. Dr. O'Reilly offers a 12-week live course for women who have gone quiet, lost confidence, or find it hard to stand up for themselves, and are ready to become who they are meant to be.</p>
        <p class="lead">Get on the waiting list, and as soon as the course reopens, you’ll be the first to know.</p>
        <a class="btn" href="${WAITLIST}" target="_blank" rel="noopener">Yes, I want to be on your waiting list</a>
        <a class="btn ghost" href="https://womenneedconnection.com" target="_blank" rel="noopener">I’m not ready for that, but I’d like to learn more</a>
        <p class="printonly small">Join the waiting list at: womenneedconnection.com/you-do-you-ill-do-me-waitlist-opt-in-page-page</p>
      </div>`;
  }

  main.innerHTML = `<section class="${cls}">${h}</section>`;
  wire(s);
}

function wire(s){
  main.querySelectorAll('[data-next]').forEach(b => b.onclick = next);
  main.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
    main.querySelectorAll('[data-v]').forEach(x => x.classList.remove('on','was'));
    b.classList.add('on'); answers[s.k] = +b.dataset.v;
    setTimeout(next, 300);
  });
  if(s.t==='build'){
    const r = scoreIt(), w = [r.pct[0], r.pct[1], r.pct[2], r.baro];
    const t = [...main.querySelectorAll('.build .track i')];
    t.forEach((el,k) => setTimeout(() => el.style.width = Math.max(6,w[k]) + '%', 250 + k*450));
    setTimeout(() => { const c = document.getElementById('cont'); c.disabled = false; c.focus({preventScroll:true}); }, 250 + 4*450 + 600);
  }
  if(s.t==='email'){
    const f = document.getElementById('f'), em = document.getElementById('em'), err = document.getElementById('err');
    f.onsubmit = e => {
      e.preventDefault();
      const v = em.value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ err.textContent='Please check your email address.'; err.hidden = false; em.focus(); return; }
      var fne=document.getElementById('fn'),fnv=(fne.value||'').trim(); if(!fnv){err.textContent='Please add your first name.'; err.hidden=false; fne.focus(); return;} window.__wncFN=fnv; window.__wncURL='https://womenneedconnection.com/your-results?q=an&r='+scoreIt().key+'&n='+encodeURIComponent(fnv); leadEmail = v; submitLead(v); next();
    };
  }
  if(s.t==='result'){
    const r = scoreIt();
    requestAnimationFrame(() => setTimeout(() => {
      document.getElementById('pin').style.left = r.baro + '%';
      main.querySelectorAll('.trk i').forEach(el => el.style.width = el.dataset.w + '%');
      const bn = document.getElementById('bn'); const t0 = performance.now();
      const tick = now => { const k = Math.min(1,(now-t0)/1400); bn.textContent = Math.round(r.baro*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, 150));
    var pb=document.getElementById('print'); pb.textContent='Download my results PDF'; pb.onclick = () => window.open(window.__wncURL);
  }
}

function submitLead(email){
  if(PREVIEW) return;
  fetch(WEBHOOK, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email:email,first_name:window.__wncFN||"",result_label:PROFILES[scoreIt().key].name,results_link:window.__wncURL||""})}).catch(console.error);
}

render();
})();