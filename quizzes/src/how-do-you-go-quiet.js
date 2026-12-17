(function(){var R=document.getElementById('wnc-quiz');if(!R)return;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600&display=swap';document.head.appendChild(l);var st=document.createElement('style');st.textContent=":root{--plum:#1f1d2a;--plum-raised:#2c2939;--plum-line:#433f55;--cream:#fefbf6;--text:#e9e7f7;--quiet:#b9b4cc;--orange:#ff6d4d;--orange-soft:#ff8a6e;--green:#8cb731;--tile-on:#fefbf6;--ink:#2b2b2b;--serif:\"Playfair Display\",Georgia,serif;--sans:Inter,\"Helvetica Neue\",Arial,sans-serif;color-scheme:dark}*,*::before,*::after{box-sizing:border-box}html,body{height:100%}body{background:var(--plum);color:var(--text);font-family:var(--sans);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}.app{min-height:100%;display:flex;flex-direction:column;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}.top{width:100%;max-width:480px;margin:0 auto;padding-block:14px 6px;display:grid;grid-template-columns:40px 1fr 40px;align-items:center;gap:10px}.back{width:40px;height:40px;border:0;background:none;color:var(--quiet);font-size:22px;cursor:pointer;border-radius:50%}.back:hover{background:var(--plum-raised);color:var(--cream)}.back:focus-visible,.btn:focus-visible,.tile:focus-visible,.dot:focus-visible,input:focus-visible{outline:2px solid var(--orange-soft);outline-offset:3px}.bar{height:6px;background:var(--plum-raised);border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:var(--green);border-radius:99px;transition:width .5s ease}.leaf{width:32px;height:32px;justify-self:end;transition:transform .5s ease}main{flex:1;width:100%;max-width:480px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding-block:18px 32px;gap:22px}.screen{display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;animation:in .45s ease both}@keyframes in{from{opacity:.0;transform:translateY(10px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.screen{animation:none}.bar i,.leaf{transition:none}}.eyebrow{font-size:13px;letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft);font-weight:500}h1,h2{font-family:var(--serif);font-weight:400;color:var(--cream);letter-spacing:-.015em;line-height:1.12;text-wrap:balance;margin:0}h1{font-size:clamp(28px,6vw,34px)}h2{font-size:clamp(24px,5vw,30px)}h1 em,h2 em{color:var(--orange-soft);font-style:italic}.lead{max-width:30em;color:var(--text);margin:0;text-wrap:pretty}.small{font-size:14px;color:var(--quiet);margin:0}.btn{appearance:none;border:0;background:var(--orange);color:var(--ink);font:600 16px var(--sans);letter-spacing:.5px;padding:17px 34px;border-radius:12px;cursor:pointer;width:100%;max-width:340px;box-shadow:0 8px 22px rgba(0,0,0,.28);transition:transform .15s}.btn:hover{transform:translateY(-1px)}.btn.ghost{background:transparent;color:var(--orange);box-shadow:inset 0 0 0 1.5px var(--orange);margin-top:12px}a.btn{display:block;text-decoration:none;text-align:center;box-sizing:border-box}.after{display:flex;flex-direction:column;align-items:center;gap:16px;width:100%}.btn[disabled]{opacity:.35;cursor:default;transform:none}.tiles{display:grid;gap:12px;width:100%}.tiles.two{grid-template-columns:1fr 1fr}.tile{appearance:none;display:flex;align-items:center;gap:14px;text-align:left;width:100%;background:var(--plum-raised);color:var(--text);border:1px solid var(--plum-line);border-radius:14px;padding:16px 18px;font:400 16px/1.4 var(--sans);cursor:pointer;transition:background .15s,border-color .15s,transform .15s}.tile:hover{border-color:var(--quiet);transform:translateY(-1px)}.tile.pic{flex-direction:column;justify-content:center;text-align:center;padding:20px 12px;min-height:150px;gap:10px;font-size:15px}.tile svg{flex:none}.tile.on{background:var(--tile-on);color:var(--ink);border-color:var(--tile-on)}.check{flex:none;width:22px;height:22px;border-radius:6px;border:1.5px solid var(--quiet);display:grid;place-items:center}.tile.on .check{background:var(--orange);border-color:var(--orange)}.tile.on .check::after{content:\"\";width:9px;height:5px;border:2px solid var(--ink);border-top:0;border-right:0;transform:rotate(-45deg) translate(1px,-1px)}.quote{margin-top:16px;background:var(--cream);color:var(--ink);border-radius:16px;padding:26px 24px 22px;max-width:380px;width:100%;position:relative;font-family:var(--serif);font-style:italic;font-size:21px;line-height:1.35}.quote::before{content:\"\\201C\";position:absolute;top:-30px;left:18px;font:400 72px/1 var(--serif);color:var(--orange-soft)}.scale{display:flex;gap:10px;justify-content:center}.dot{width:52px;height:52px;border-radius:12px;border:1px solid var(--plum-line);background:var(--plum-raised);color:var(--cream);font:600 18px var(--sans);cursor:pointer}.dot:hover{border-color:var(--quiet)}.dot.on{background:var(--cream);color:var(--ink)}.ends{display:flex;justify-content:space-between;width:100%;max-width:300px;font-size:13px;color:var(--quiet)}.creds{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}.cred{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;color:var(--quiet)}.cred b{font:400 24px var(--serif);color:var(--cream)}.card{background:var(--plum-raised);border:1px solid var(--plum-line);border-radius:16px;padding:20px 22px;text-align:left;width:100%}.card h3{margin:0 0 10px;font:500 13px var(--sans);letter-spacing:2px;text-transform:uppercase;color:var(--orange-soft)}.card ul{margin:0;padding-left:20px;display:grid;gap:6px}.card p{margin:0}.belief{font-family:var(--serif);font-style:italic;font-size:20px;color:var(--cream);line-height:1.35}.build{display:grid;gap:16px;width:100%;text-align:left}.build .row{display:grid;gap:6px}.build .row span{display:flex;justify-content:space-between;font-size:14px}.build .row small{color:var(--quiet)}.build .track{height:6px;border-radius:99px;background:var(--plum-raised);overflow:hidden}.build .track i{display:block;height:100%;width:0;border-radius:99px;transition:width 1.1s ease}input[type=email],#fn{width:100%;max-width:360px;padding:16px 18px;border-radius:12px;border:1px solid var(--plum-line);background:var(--cream);color:var(--ink);font:400 16px var(--sans)}.sample{font-size:12px;color:var(--quiet);text-align:center;padding-block:4px 14px}.fig{display:block;flex:none;overflow:visible}.tile .fig{width:76px;height:57px}.hero{width:170px;max-width:55%;height:auto;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:bob 4s ease-in-out infinite}.pic-scene{width:220px;max-width:100%;height:auto;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:rise .6s ease both}.ans{width:88px;height:66px;object-fit:cover;border-radius:10px;flex:none}.girls{display:flex;justify-content:center;gap:10px;width:100%}.girls img{width:clamp(64px,20vw,92px);aspect-ratio:3/4;object-fit:cover;border-radius:18px;box-shadow:0 8px 20px rgba(0,0,0,.35);animation:bob 3.6s ease-in-out infinite}.girls.two img{width:clamp(110px,34vw,150px)}.gf{margin:0;display:flex;flex-direction:column;align-items:center;gap:6px}.gf figcaption{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.8}.garrow{align-self:center;display:flex;color:#ff7a59;margin-bottom:22px}.garrow svg{width:30px;height:30px}.girls img:nth-child(2){animation-delay:.5s}.girls img:nth-child(3){animation-delay:1s}.girls img:nth-child(4){animation-delay:1.5s}@media (prefers-reduced-motion:reduce){.girls img{animation:none}}@keyframes rise{from{opacity:.4;transform:scale(.96)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.hero,.pic-scene{animation:none}}.tile span:last-child{min-width:0}.scene{width:210px;height:auto;max-width:100%;aspect-ratio:200/110}.fo{fill:var(--orange-soft)}.fl{fill:var(--quiet)}.fg{fill:var(--green)}.fc{fill:var(--cream)}.so{stroke:var(--orange-soft)}.sl{stroke:var(--quiet)}.sc{stroke:var(--cream)}.ln{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.tile.on .fc{fill:var(--ink)}.tile.on .sc{stroke:var(--ink)}.tile.on .fl{fill:#8a84a3}.tile.on .sl{stroke:#8a84a3}.fig .a{transform-box:fill-box;transform-origin:50% 100%}.a-bob{animation:bob 2.4s ease-in-out infinite}.a-droop{animation:droop 3s ease-in-out infinite}.fig .a-pulse{animation:pulse 1.8s ease-in-out infinite;transform-origin:50% 50%}.fig .a-wag{animation:wag 1.2s ease-in-out infinite;transform-origin:0% 50%}.a-shrink{animation:shrink 2.6s ease-in-out infinite}.a-toss{animation:toss 1.4s ease-in-out infinite}.a-fade{animation:fade 3s ease-in-out infinite}.a-away{animation:away 3.2s ease-in-out infinite}.a-drop{animation:drop 1.6s linear infinite}.a-drift{animation:drift 4s ease-in-out infinite}.fig .a-spin{animation:spin 4s linear infinite;transform-origin:50% 50%}.a-sway{animation:sway 2.8s ease-in-out infinite}.a-blink{animation:blink 2.4s ease-in-out infinite}.a-shake{animation:shake .5s ease-in-out infinite}.a-reach{animation:reach 3s ease-in-out infinite}.a-wave1{animation:wave1 3s ease-in-out infinite}.a-wave2{animation:wave2 3s ease-in-out infinite}.tile.pic svg{animation:bob 3.2s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-3px)}}@keyframes droop{0%,30%,100%{transform:none}50%,80%{transform:translateY(2.5px) rotate(8deg)}}@keyframes pulse{50%{transform:scale(1.25)}}@keyframes wag{50%{transform:rotate(14deg)}}@keyframes shrink{50%{transform:scale(.88)}}@keyframes toss{50%{transform:translateY(-10px)}}@keyframes fade{0%,25%,100%{opacity:1}55%,80%{opacity:.12}}@keyframes away{0%,20%,100%{transform:none}55%,80%{transform:translateX(8px)}}@keyframes drop{0%{transform:translateY(-4px);opacity:0}20%{opacity:1}100%{transform:translateY(9px);opacity:0}}@keyframes drift{50%{transform:translateX(5px)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes sway{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}@keyframes blink{0%,100%{opacity:.15}40%,70%{opacity:1}}@keyframes shake{50%{transform:translateX(2px)}}@keyframes reach{0%,20%,100%{transform:none}50%,70%{transform:translateX(-10px)}}@keyframes wave1{0%,20%,100%{opacity:1}50%,80%{opacity:0}}@keyframes wave2{0%,20%,100%{opacity:0}50%,80%{opacity:1}}@media (prefers-reduced-motion:reduce){.fig *,.tile.pic svg{animation:none!important}.a-wave1{opacity:0}.a-wave2{opacity:1}}@media (max-height:960px){main{padding-block:8px 12px;gap:12px}.screen{gap:12px}.pic-scene{width:180px}.hero{width:140px}.tile{padding:10px 14px}.tiles{gap:8px}.ans{width:64px;height:48px}.card{padding:10px 14px;font-size:14.5px;line-height:1.45}.card h3{margin-bottom:5px}.card ul{gap:2px}.result-pic{width:110px}.sample{padding-block:2px 8px}}@media (max-height:700px){h1{font-size:28px}h2{font-size:23px}.lead{font-size:15px;line-height:1.5}.pic-scene{width:150px}.hero{width:110px}.btn{padding:13px 24px}.tile{padding:8px 12px;font-size:15px}.tile.pic{min-height:110px;padding:12px 8px}.tile.pic svg{width:40px;height:40px}.ans{width:56px;height:42px}.creds{gap:8px}.cred{font-size:12px;gap:2px}.cred b{font-size:20px}.card{font-size:14px;line-height:1.45}.belief{font-size:17px}.result-pic{width:120px}.top{padding-block:8px 2px}}@media (max-height:800px){.result-pic{width:110px}.card{padding:9px 14px;font-size:14px;line-height:1.4}.card h3{font-size:12px;margin-bottom:4px}.belief{font-size:16px}.hands-pic{width:120px}.creds .cred{font-size:12px}.multi-pic{width:140px}}@media (max-height:700px){.result-pic{width:90px}.hands-pic{width:100px}.multi-pic{width:120px}.sample{font-size:11px}}@media (max-height:720px){.result-pic{width:76px}.card{padding:7px 12px;font-size:13.5px;line-height:1.38}.card ul{gap:0}.screen{gap:9px}main{padding-block:4px 8px}}.back[hidden]{display:block;visibility:hidden}.q-quote{margin-top:22px}.q-pic{width:200px}@media (max-height:800px){.q-pic{width:150px}}@media (max-height:700px){.q-pic{width:110px}}.scale5{display:grid;gap:10px;width:100%}.scale5 .tile{justify-content:flex-start;padding:14px 18px}.dotmark{flex:none;width:22px;height:22px;border-radius:50%;border:1.5px solid var(--quiet);display:grid;place-items:center}.tile.on .dotmark{background:var(--orange);border-color:var(--orange)}.tile.on .dotmark::after{content:\"\";width:8px;height:8px;border-radius:50%;background:var(--ink)}.tile.was{border-color:var(--orange-soft)}.gauge{width:100%;text-align:center}.gauge .num{font:400 64px/1 var(--serif);color:var(--cream);margin:4px 0 2px}.gauge .num small{font-size:20px;color:var(--quiet)}.track5{position:relative;height:12px;border-radius:99px;background:linear-gradient(90deg,#ff8a6e 0%,#f0a64a 45%,#8cb731 100%);margin:16px 4px 8px}.pin{position:absolute;top:50%;width:24px;height:24px;border-radius:50%;background:var(--cream);border:4px solid var(--plum);box-shadow:0 0 0 2px var(--cream);transform:translate(-50%,-50%);left:0;transition:left 1.4s cubic-bezier(.2,.8,.2,1)}.gauge .ends{max-width:none;margin:0 auto}.dim{display:grid;gap:4px;margin-top:14px}.dim:first-of-type{margin-top:4px}.dim .row1,.dim .row2{display:flex;justify-content:space-between;gap:10px}.dim .row1 b{font-weight:600;color:var(--cream)}.dim .row2{font-size:13.5px;color:var(--quiet)}.dim .trk{height:8px;border-radius:99px;background:var(--plum);overflow:hidden}.dim .trk i{display:block;height:100%;width:0;border-radius:99px;transition:width 1.2s ease}.note{font-size:14px;color:var(--quiet);margin-top:12px!important}.note em{color:var(--text);font-style:normal;font-weight:600}.card li strong{color:var(--cream);font-weight:600}.card ul.needs{padding-left:18px;gap:10px}.card .q{font-family:var(--serif);font-style:italic;color:var(--cream);font-size:19px}.credit{display:block;font-size:13px;color:var(--quiet);margin-top:10px}.disc{font-size:13px;color:var(--quiet);text-align:left;margin:0;border-left:2px solid var(--plum-line);padding-left:12px}.cta{background:linear-gradient(180deg,#2c2939,#262333);border:1px solid var(--plum-line);border-radius:18px;padding:26px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.cta .prog{font:400 26px/1.15 var(--serif);color:var(--cream);margin:0}.cta .prog sup{font-size:.45em;vertical-align:top;position:relative;top:.35em}.cta .meta{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--green);font-weight:600;margin:0}.printbtn{appearance:none;background:none;border:0;color:var(--quiet);font:500 14px var(--sans);text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:6px}.printbtn:hover{color:var(--cream)}.err{color:#ff8a6e;font-size:14px;margin:0}.big-pic{width:240px}@media (max-height:800px){.big-pic{width:190px}.gauge .num{font-size:52px}}@media (max-height:700px){.big-pic{width:150px}.scale5 .tile{padding:10px 14px}.scale5{gap:7px}.q-quote{font-size:18px;padding:20px 18px 16px}}.results .result-pic{width:220px!important}.results .card{padding:18px 20px!important;font-size:15px!important;line-height:1.55!important}.results .card ul{gap:10px!important}.results .card h3{margin-bottom:10px!important;font-size:13px!important}.results.screen{gap:18px!important}@media print{body{background:#fff;color:#2b2b2b}.top,.printbtn,.cta .btn,.cta .ghost{display:none!important}.card,.cta{background:#fff!important;border-color:#ccc!important}h1,h2,.gauge .num,.card .q,.dim .row1 b,.card li strong,.cta .prog{color:#2b2b2b!important}.lead,.disc,.dim .row2,.note,.credit{color:#444!important}.dim .trk{background:#eee}.pic-scene{box-shadow:none;animation:none}.printonly{display:block!important}}.printonly{display:none}";document.head.appendChild(st);R.innerHTML="<div class=\"app\">\n  <div class=\"top\">\n    <button class=\"back\" id=\"back\" aria-label=\"Go back\" hidden>&#8249;</button>\n    <div class=\"bar\" aria-hidden=\"true\"><i id=\"bar\"></i></div>\n    <img class=\"leaf\" id=\"leaf\" alt=\"Women Need Connection\" src=\"https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab491ca1c60e4d8077c1.png\">\n  </div>\n  <main id=\"main\" aria-live=\"polite\"></main>\n</div>";const QIMG=["https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab71bd36322ae237ccdf.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab71ddcd97ce5ad6416e.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab711ca1c60e4d807d45.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab71ddcd97ce5ad64179.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab711ca1c60e4d807d44.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab71a18bc04b9aac4bb0.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab711ca1c60e4d807d6a.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab71512d2edab6a61446.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab71421749dec7ccced8.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7b512d2edab6a615b9.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7bddcd97ce5ad64311.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7b1ca1c60e4d807ec2.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7bddcd97ce5ad64312.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7b512d2edab6a615bf.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7bfbdd54a827c1e682.png", "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7b1dee4a7aa10db9b0.png"];const PIMG={"intro": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7bddcd97ce5ad64328.jpg", "approval": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7ba0f7dd9c0a81d840.png", "carrying": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7ba0f7dd9c0a81d84a.png", "peace": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7cbd36322ae237ce78.png", "hidden": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7bd3a37f5ae471fb7f.png", "email": "https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f734.png"};

const PREVIEW = false;

const DIMS = [
 {name:"Living for Approval",clin:"Externalized Self-Perception",pic:"approval",alt:"A woman looking into a hand mirror that shows other people's faces instead of her own",
  write:"Your sense of yourself has come to depend heavily on how others see you. When approval is the compass, your own perspective grows quiet. The work here is rebuilding an internal reference point — a sense of yourself that holds even when others are displeased."},
 {name:"Carrying Everyone",clin:"Care as Self-Sacrifice",pic:"carrying",alt:"A woman carrying things for everyone around her while her own cup sits forgotten",
  write:"You’ve made caring for others your default, often at your own expense. It’s generous — and it’s also how you disappear. The work here is learning that your needs belong in the room too, not only after everyone else’s."},
 {name:"Keeping the Peace",clin:"Silencing the Self",pic:"peace",alt:"A woman holding a white dove, her unspoken words floating above her",
  write:"You’ve learned to go quiet to keep things smooth. It can look like peace, but it’s costing you your voice. The work here is discovering that you can speak and stay connected — that the relationship can hold your truth."},
 {name:"The Self You Hide",clin:"The Divided Self",pic:"hidden",alt:"A woman lowering a smiling mask to show her real, tender face",
  write:"There’s a gap between the self you show and the self you are. You can look completely fine while feeling unseen. The work here is closing that gap — letting the woman inside be the one in the room."}
];
const STATEMENTS = [
 {t:"I tend to judge myself by how others see me, more than by what I know to be true.",d:0},
 {t:"I put the needs of people I love ahead of my own, almost automatically.",d:1},
 {t:"I keep my real feelings to myself to avoid conflict or tension.",d:2},
 {t:"The version of me that others see is different from who I am inside.",d:3},
 {t:"I measure my worth by whether the people close to me are pleased with me.",d:0},
 {t:"I feel responsible for keeping the people around me okay.",d:1},
 {t:"I stay quiet about things that bother me so I don’t make it a thing.",d:2},
 {t:"I often feel like I’m performing being fine while something else is true underneath.",d:3},
 {t:"When someone is disappointed in me, I take it as proof that something is wrong with me.",d:0},
 {t:"Caring for everyone else leaves little energy for me, and I rarely question it.",d:1},
 {t:"I hold back what I want to say because speaking up feels risky.",d:2},
 {t:"There’s a part of me I keep hidden, even from the people closest to me.",d:3},
 {t:"I shape what I say and do around what will keep others approving of me.",d:0},
 {t:"I find it hard to consider my own needs when someone else needs something.",d:1},
 {t:"I say I’m fine when I’m not, just to keep things smooth.",d:2},
 {t:"I can seem completely okay on the outside while feeling unseen on the inside.",d:3}
];
const SCALE = [["Strongly agree",5],["Somewhat agree",4],["Neither agree nor disagree",3],["Somewhat disagree",2],["Strongly disagree",1]];
const QALT = [
 "A woman surrounded by people holding up score cards",
 "A woman serving everyone at the dinner table, her own plate empty",
 "A woman holding a small glowing heart close, lips pressed together",
 "A woman smiling at a party while her reflection looks sad",
 "A woman watching someone's face hopefully across a table",
 "A woman holding an umbrella over her family while she stands in the rain",
 "A woman in the kitchen biting her tongue about the dishes",
 "An elegant woman waving on stage while her shadow slumps",
 "A woman reading a note under a small dark cloud as someone walks away",
 "A tired woman on the sofa with an empty battery glowing above her",
 "A woman at dinner with her hand over her mouth, holding back her words",
 "A woman holding a small glowing box close to her heart",
 "A woman moving on faint puppet strings, smiling politely",
 "A woman setting down her tea untouched as someone calls her",
 "A woman giving a thumbs up with a tear in her eye",
 "A woman standing unnoticed in a busy crowd"
];
const WAITLIST = "https://womenneedconnection.com/you-do-you-ill-do-me-waitlist-opt-in-page-page";
const HOME = "https://womenneedconnection.com";
const WEBHOOK = /quiza/.test(location.pathname) ? "https://services.leadconnectorhq.com/hooks/Hf8xY4cnAxgIAUuAS3v9/webhook-trigger/2825efa8-e1d4-4165-a987-81cbf4422e24" : "https://services.leadconnectorhq.com/hooks/Hf8xY4cnAxgIAUuAS3v9/webhook-trigger/1fa9b9db-ae85-40e2-bb86-2b08d1e39916";

const S = [{t:'intro'},{t:'hands'}];
STATEMENTS.forEach((s,k)=>{ if(k===8) S.push({t:'half'}); S.push({t:'q',k}); });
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
  const scores = [0,0,0,0];
  STATEMENTS.forEach((st,k) => scores[st.d] += answers[k]);
  let top = 0; for(let d=1; d<4; d++){ if(scores[d] > scores[top]) top = d; }
  const tot = scores[0]+scores[1]+scores[2]+scores[3];
  const band = tot<=32 ? "emerging" : tot<=56 ? "established" : "entrenched";
  return {scores, top, tot, band};
}

function level(s){ return s<=9 ? ["Low","#8cb731"] : s<=14 ? ["Moderate","#f0a64a"] : ["High","#ff8a6e"]; }

function render(){
  const s = S[i];
  bar.style.width = Math.round(i/(S.length-1)*100) + '%';
  leaf.style.transform = `scale(${1+i/(S.length-1)*.35}) rotate(${i*2}deg)`;
  back.hidden = (i===0 || s.t==='result');
  let h = '', cls = 'screen';

  if(s.t==='intro'){
    h = `<div class="eyebrow">Free &middot; 3-minute self-assessment</div>
      <h1>How do you <em>go quiet</em>? The 4 patterns women fall into</h1>
      <img class="pic-scene big-pic" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab7bddcd97ce5ad64328.jpg" alt="A woman confident at work, and quiet at home" width="240" height="180">
      <p class="lead">You’re respected everywhere but home. This short, research-based assessment shows you <em>how</em> the quiet is showing up — across the four patterns of self-silencing, drawn from the published work of Dr. Dana Jack.</p>
      <button class="btn" data-next>Begin the assessment</button>
      <p class="small">16 statements &middot; about three minutes &middot; there are no right answers.</p>`;
  }
  if(s.t==='hands'){
    h = `<img class="pic-scene hands-pic" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab59d3a37f5ae471f6e9.jpeg" alt="Dr. Kerry O'Reilly" width="200" height="200">
      <h2>You’re in good hands</h2>
      <p class="lead">This assessment was written by Dr. Kerry O'Reilly, a psychoanalyst and couples therapist who has spent over 20 years helping women who have gone quiet find their voice again.</p>
      <div class="creds">
        <div class="cred"><b>20+</b>years helping women and couples</div>
        <div class="cred"><b>16</b>short statements</div>
        <div class="cred"><b>4</b>patterns of going quiet</div></div>
      <button class="btn" data-next>I’m ready</button>`;
  }
  if(s.t==='half'){
    h = `<img class="pic-scene" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f732.png" alt="A woman resting with her hand on her heart" width="220" height="165">
      <div class="eyebrow">Halfway there</div>
      <h2>Take one slow breath <em>out</em>.</h2>
      <p class="lead">Feel your feet on the floor. You’re doing something kind for yourself just by noticing. Eight more to go.</p>
      <button class="btn" data-next>Keep going</button>`;
  }
  if(s.t==='q'){
    const st = STATEMENTS[s.k];
    h = `<div class="eyebrow">Statement ${s.k+1} of ${STATEMENTS.length}</div>
      <h2>How much do you <em>agree</em>?</h2>
      <img class="pic-scene q-pic" src="${QIMG[s.k]}" alt="${esc(QALT[s.k])}" width="200" height="150">
      <div class="quote q-quote">${esc(st.t)}</div>
      <div class="scale5" role="group" aria-label="How much do you agree">
        ${SCALE.map(([l,v]) => `<button class="tile${answers[s.k]===v?' was':''}" data-v="${v}"><span class="dotmark"></span><span>${esc(l)}</span></button>`).join('')}
      </div>`;
  }
  if(s.t==='build'){
    h = `<h2>Reading your <em>patterns</em></h2><p class="small">Based on your 16 answers</p>
      <div class="build">
        ${DIMS.map((d,k)=>`<div class="row"><span>${d.name} <small>${d.clin}</small></span><div class="track"><i style="background:${['var(--green)','var(--orange-soft)','var(--quiet)','var(--cream)'][k]}"></i></div></div>`).join('')}
      </div>
      <button class="btn" data-next id="cont" disabled>Continue</button>`;
  }
  if(s.t==='email'){
    h = `<img class="pic-scene" src="https://assets.cdn.filesafe.space/1c9yr9nz1RAhczmH66u6/media/6af4ab5ad3a37f5ae471f734.png" alt="A woman smiling as she opens a glowing envelope" width="220" height="165">
      <div class="eyebrow">Your results are ready</div>
      <h2>Where should I send <em>your results</em>?</h2>
      <p class="lead">Enter your email and I’ll show you your profile — your score across all four dimensions of self-silencing, what each one means, and where it tends to lead.</p>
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
    const r = scoreIt(), p = DIMS[r.top];
    h = `<div class="eyebrow">Your self-silencing profile</div>
      <img class="pic-scene result-pic" src="${PIMG[p.pic]}" alt="${esc(p.alt)}" width="220" height="165">
      <p class="small" style="margin-top:4px">Your most pronounced pattern</p>
      <h1 style="margin-top:-6px">${esc(p.name)}</h1>
      <p class="lead">${esc(p.write)}</p>

      <div class="card">
        <h3>Your four dimensions</h3>
        ${DIMS.map((d,k) => { const lv = level(r.scores[k]);
          return `<div class="dim"><div class="row1"><b>${d.name}</b><span style="color:${lv[1]};font-weight:600">${lv[0]}</span></div>
            <div class="row2"><span>${d.clin}</span><span>${r.scores[k]}/20</span></div>
            <div class="trk"><i data-w="${r.scores[k]/20*100}" style="background:${lv[1]}"></i></div></div>`; }).join('')}
      </div>

      <p class="lead" style="font-weight:500;color:var(--cream)">Your overall level: ${r.band}. (Total score: ${r.tot} of 80.)</p>

      <div class="card">
        <h3>What this measures</h3>
        <p>Self-silencing describes the habit of suppressing your own thoughts, needs, and feelings to protect a close relationship. It is a learned, often early adaptation — a way of staying safe and connected — not a flaw or a weakness.</p>
        <p style="margin-top:10px">The research is consistent: sustained self-silencing is linked to depression, lowered self-esteem, internalized anger, and a gradual loss of one’s own sense of self. Naming it is the first step in reversing it.</p>
        <span class="credit">Based on the self-silencing framework of Dr. Dana Crowley Jack.</span>
      </div>

      <div style="text-align:center;margin:22px 0"><button class="btn" type="button" onclick="window.open(window.__wncURL)">Download my results PDF</button></div><p class="disc">This assessment is a structured self-reflection, not a clinical diagnosis. If your results resonate and you have been struggling with your mood, consider speaking with a qualified mental-health professional.</p>

      ${ENDING}`;
  }

  main.innerHTML = `<section class="${cls}">${h}</section>`;
  wire(s);
}

const ENDING = `<div class="cta">
        <h2>There’s more to <em>your story</em>.</h2>
        <p class="lead">Your pattern made sense once. It doesn’t have to run your life now. Dr. O'Reilly offers a 12-week live course for women who have gone quiet, lost confidence, or find it hard to stand up for themselves, and are ready to become who they are meant to be.</p>
        <p class="lead">Get on the waiting list, and as soon as the course reopens, you’ll be the first to know.</p>
        <a class="btn" href="${WAITLIST}" target="_blank" rel="noopener">Yes, I want to be on your waiting list</a>
        <a class="btn ghost" href="${HOME}" target="_blank" rel="noopener">I’m not ready for that, but I’d like to learn more</a>
      </div>`;

function wire(s){
  main.querySelectorAll('[data-next]').forEach(b => b.onclick = next);
  main.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
    main.querySelectorAll('[data-v]').forEach(x => x.classList.remove('on','was'));
    b.classList.add('on'); answers[s.k] = +b.dataset.v;
    setTimeout(next, 300);
  });
  if(s.t==='build'){
    const r = scoreIt();
    const t = [...main.querySelectorAll('.build .track i')];
    t.forEach((el,k) => setTimeout(() => el.style.width = Math.max(6, r.scores[k]/20*100) + '%', 250 + k*450));
    setTimeout(() => { const c = document.getElementById('cont'); c.disabled = false; c.focus({preventScroll:true}); }, 250 + 4*450 + 600);
  }
  if(s.t==='email'){
    const f = document.getElementById('f'), em = document.getElementById('em'), err = document.getElementById('err');
    f.onsubmit = e => {
      e.preventDefault();
      const v = em.value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ err.textContent='Please check your email address.'; err.hidden = false; em.focus(); return; }
      var fne=document.getElementById('fn'),fnv=(fne.value||'').trim(); if(!fnv){err.textContent='Please add your first name.'; err.hidden=false; fne.focus(); return;} window.__wncFN=fnv; window.__wncURL='https://womenneedconnection.com/your-results?q=si&r='+DIMS[scoreIt().top].name.toLowerCase().split(' ').join('-')+'&n='+encodeURIComponent(fnv); leadEmail = v; submitLead(v); next();
    };
  }
  if(s.t==='result'){
    requestAnimationFrame(() => setTimeout(() => {
      main.querySelectorAll('.trk i').forEach(el => el.style.width = el.dataset.w + '%');
    }, 150));
  }
}

function submitLead(email){
  if(PREVIEW) return;
  const r = scoreIt();
  fetch(WEBHOOK, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({
    email: email, first_name: window.__wncFN||"", results_link: window.__wncURL||"",
    livingForApproval: r.scores[0], carryingEveryone: r.scores[1], keepingThePeace: r.scores[2], selfYouHide: r.scores[3],
    totalScore: r.tot, topPattern: DIMS[r.top].name, topPatternClinical: DIMS[r.top].clin
  })}).catch(console.error);
}

render();
})();