/* v51 牌位徽章特效（ES5、無反引號，可直接搬進 PAGE_HTML）
   rkBadge(tier, size, opt) → 元素；tier 0～5＝星塵、流光、熠星、曜日、星河、星律
   opt.full：播完整特效（大圖）；否則只靜態＋反光（小圖示）
   opt.base：圖檔路徑前綴 */
var RK_NAMES = ['星塵', '流光', '熠星', '曜日', '星河', '星律'];
var RK_BASE = 'https://arthur40391-pixel.github.io/math-quest/comic/s3/v51/badge/';
function rkCss() {
  if (document.getElementById('rk-css')) return;
  var s = document.createElement('style'); s.id = 'rk-css';
  s.textContent = [
    '.rkb{position:relative;display:inline-block;flex:none}',
    '.rkb>*{position:absolute;pointer-events:none}',
    '.rkb img{width:100%;height:100%;left:0;top:0;object-fit:contain}',
    '.rkb .sheen{left:18%;top:18%;width:64%;height:64%;border-radius:50%;overflow:hidden}',
    '.rkb .sheen:after{content:"";position:absolute;left:-60%;top:-10%;width:45%;height:120%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);animation:rkSheen 4s ease-in-out infinite}',
    '@keyframes rkSheen{0%,62%{left:-60%}100%{left:130%}}',
    '.rkb .breath{left:10%;top:10%;width:80%;height:80%;border-radius:50%;box-shadow:0 0 18px 6px rgba(60,255,170,.55),inset 0 0 18px 4px rgba(60,255,170,.45);animation:rkBreath 3s ease-in-out infinite}',
    '@keyframes rkBreath{0%,100%{opacity:.25}50%{opacity:1}}',
    '.rkb .tw{width:9%;height:9%;background:radial-gradient(circle,#fff 0,rgba(255,255,255,.8) 18%,transparent 60%);animation:rkTw 2.4s ease-in-out infinite;opacity:0}',
    '.rkb .tw:before,.rkb .tw:after{content:"";position:absolute;left:45%;top:-40%;width:10%;height:180%;background:linear-gradient(transparent,#fff,transparent)}',
    '.rkb .tw:after{transform:rotate(90deg)}',
    '@keyframes rkTw{0%,70%,100%{opacity:0;transform:scale(.3)}82%{opacity:1;transform:scale(1.1)}}',
    '.rkb .spin{animation:rkSpin 40s linear infinite}',
    '.rkb .spinR{animation:rkSpin 60s linear infinite reverse}',
    '@keyframes rkSpin{to{transform:rotate(360deg)}}',
    '.rkb .lava{animation:rkLava 6s ease-in-out infinite,rkSpin 90s linear infinite}',
    '@keyframes rkLava{0%,100%{filter:brightness(1) saturate(1)}50%{filter:brightness(1.25) saturate(1.3) hue-rotate(-8deg)}}',
    '.rkb .y4heat{left:6%;top:2%;width:96%;height:96%;border-radius:50%;background:radial-gradient(circle at 54% 44%,rgba(255,190,60,.75),rgba(255,110,0,.35) 45%,rgba(255,80,0,0) 62%);animation:rkBreath 1.8s ease-in-out infinite}',
    '.rkb .y4c{transform-origin:49.75% 48.9%;filter:url(#rkFlow);animation:rkSpin 20s linear infinite}',
    '.rkb .y4g{transform-origin:49.75% 48.9%;mix-blend-mode:screen;opacity:.55;animation:rkSpin 7s linear infinite}',
    '.rkb .y4s{filter:url(#rkLava3)}',
    '.rkb .y4s2{filter:url(#rkLava4) brightness(1.3) saturate(1.2);mix-blend-mode:screen;opacity:0;animation:rkX 2.2s ease-in-out infinite}',
    '.rkb .y4flow{left:0;top:0;width:100%;height:100%;overflow:hidden;mix-blend-mode:screen;opacity:.85;-webkit-mask-size:100% 100%;mask-size:100% 100%}',
    '.rkb .y4fr{left:-50%;top:-50%;width:200%;height:200%;transform:rotate(-38deg)}',
    '.rkb .y4ft{left:-10%;top:0;width:220%;height:100%;background-repeat:repeat;background-size:9.1% auto;animation:rkFlowX 1.5s linear infinite}',
    '@keyframes rkFlowX{from{transform:translateX(-9.1%)}to{transform:translateX(0)}}',
    '.rkb .y4rays{left:-14%;top:-20%;width:137%;height:137%;border-radius:50%;background:repeating-conic-gradient(rgba(255,200,70,.75) 0 3deg,rgba(255,120,0,0) 6deg 13deg);-webkit-mask:radial-gradient(circle,transparent 30%,#000 40%,rgba(0,0,0,.5) 52%,transparent 68%);mask:radial-gradient(circle,transparent 30%,#000 40%,rgba(0,0,0,.5) 52%,transparent 68%);animation:rkSpin 24s linear infinite,rkBreath 2.2s ease-in-out infinite}',
    '.rkb .ember{width:2.6%;height:2.6%;margin:-1.3%;border-radius:50%;background:#fff1a8;box-shadow:0 0 5px 2px rgba(255,150,20,.95),0 0 10px 4px rgba(255,80,0,.5);opacity:0;animation:rkEmber 2.6s ease-out infinite}',
    '@keyframes rkEmber{0%{opacity:0;transform:translate(0,0) scale(1)}12%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}',
    '.rkb .erupt{left:72%;top:26%;width:0;height:0;z-index:6}',
    '.rkb .erupt b{position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;background:radial-gradient(circle,#fff8d0,rgba(255,190,40,.8) 30%,rgba(255,90,0,0) 70%);animation:rkFlash .9s ease-out forwards}',
    '.rkb .erupt u{position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:50%;border:3px solid rgba(255,210,90,.9);box-shadow:0 0 10px rgba(255,140,0,.8);animation:rkWave 1s ease-out forwards}',
    '.rkb .erupt i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:#ffe27a;box-shadow:0 0 6px 3px rgba(255,120,0,.9);animation:rkBurst 1.1s ease-out forwards}',
    '@keyframes rkFlash{0%{transform:scale(.2);opacity:1}100%{transform:scale(2.2);opacity:0}}',
    '@keyframes rkWave{0%{transform:scale(.3);opacity:1}100%{transform:scale(3.2);opacity:0}}',
    '.rkb .y4pulse.y4hot{animation:rkHot .9s ease-out,rkPulse 2.6s ease-in-out .9s infinite}',
    '@keyframes rkHot{0%{filter:brightness(1)}20%{filter:brightness(1.45) saturate(1.3)}100%{filter:brightness(1)}}',
    '.rkb .g5core{left:29.4%;top:26.9%;width:40%;height:40%;border-radius:50%;background:radial-gradient(circle,#fff 0,rgba(255,240,180,.95) 12%,rgba(255,190,90,.5) 32%,rgba(255,120,200,0) 62%);mix-blend-mode:screen;animation:rkCore 2.4s ease-in-out infinite}',
    '@keyframes rkCore{0%,100%{opacity:.55;transform:scale(.85)}50%{opacity:1;transform:scale(1.12)}}',
    '.rkb .g5rays{left:9.4%;top:6.9%;width:80%;height:80%;border-radius:50%;background:repeating-conic-gradient(rgba(255,235,170,.85) 0 2deg,rgba(255,200,120,0) 4deg 11deg);-webkit-mask:radial-gradient(circle,#000 6%,rgba(0,0,0,.6) 22%,transparent 50%);mask:radial-gradient(circle,#000 6%,rgba(0,0,0,.6) 22%,transparent 50%);mix-blend-mode:screen;animation:rkSpin 18s linear infinite,rkBreath 2.4s ease-in-out infinite}',
    '.rkb .g5band{left:0;top:42.75%;width:100%;height:10%;transform:rotate(-14.4deg);overflow:hidden;mix-blend-mode:screen;opacity:1;-webkit-mask:radial-gradient(ellipse 50% 50% at 50% 50%,#000 70%,transparent 100%);mask:radial-gradient(ellipse 50% 50% at 50% 50%,#000 70%,transparent 100%)}',
    '.rkb .g5band i{position:absolute;left:-50%;width:200%;height:50%;background-repeat:repeat;background-size:12.5% auto}',
    '.rkb .g5band i.u{top:0;animation:rkBandR 1.4s linear infinite}',
    '.rkb .g5band i.d{top:50%;animation:rkBandL 1.4s linear infinite}',
    '@keyframes rkBandR{from{transform:translateX(0)}to{transform:translateX(12.5%)}}',
    '@keyframes rkBandL{from{transform:translateX(0)}to{transform:translateX(-12.5%)}}',
    '.rkb .g5band s{position:absolute;top:30%;width:7%;height:40%;border-radius:50%;background:radial-gradient(ellipse,#fff 0,rgba(150,230,255,.9) 30%,rgba(255,120,240,0) 70%);animation:rkGlint 2.4s linear infinite;opacity:0}',
    '.rkb .g5band s.b{top:55%;animation-name:rkGlintL}',
    '@keyframes rkGlint{0%{left:-8%;opacity:0}10%,90%{opacity:1}100%{left:100%;opacity:0}}',
    '@keyframes rkGlintL{0%{left:100%;opacity:0}10%,90%{opacity:1}100%{left:-8%;opacity:0}}',
    '.rkb .g5d{filter:url(#rkDisc);animation:rkDiscB 1.8s ease-in-out infinite}',
    '@keyframes rkDiscB{0%,100%{opacity:.9}50%{opacity:1;filter:url(#rkDisc) brightness(1.35) saturate(1.2)}}',
    '.rkb .g5jet{left:-0.6%;top:45.4%;width:100%;height:3%;transform:rotate(-53.7deg);mix-blend-mode:screen}',
    '.rkb .g5jet .h{position:absolute;left:50%;top:0;width:50%;height:100%;overflow:hidden}',
    '.rkb .g5jet .h.l{left:0;transform:scaleX(-1)}',
    '.rkb .g5jet .h b{position:absolute;left:0;top:0;width:22%;height:100%;border-radius:50%;background:radial-gradient(ellipse,#fff 0,rgba(170,225,255,.95) 35%,rgba(90,160,255,0) 70%);animation:rkJet 1.3s linear infinite}',
    '.rkb .g5jet .h b+b{animation-delay:-.65s}',
    '@keyframes rkJet{0%{transform:translateX(-30%);opacity:0}15%{opacity:1}100%{transform:translateX(470%);opacity:0}}',
    '.rkb .g5jet .glow{position:absolute;left:0;top:-40%;width:100%;height:180%;background:linear-gradient(90deg,transparent,rgba(160,215,255,.9) 20%,#fff 50%,rgba(160,215,255,.9) 80%,transparent);border-radius:50%;opacity:0}',
    '.rkb .g5jet.blast .glow{animation:rkBlast 1s ease-out}',
    '@keyframes rkBlast{0%{opacity:0;transform:scaleX(.2)}25%{opacity:1;transform:scaleX(1.05)}100%{opacity:0;transform:scaleX(1.1)}}',
    '.rkb .l2rays{left:0;top:7.5%;width:100%;height:100%;border-radius:50%;background:repeating-conic-gradient(rgba(190,240,255,.8) 0 1.5deg,rgba(80,170,255,0) 3deg 9deg);-webkit-mask:radial-gradient(circle,transparent 9%,#000 16%,rgba(0,0,0,.5) 28%,transparent 34%);mask:radial-gradient(circle,transparent 9%,#000 16%,rgba(0,0,0,.5) 28%,transparent 34%);mix-blend-mode:screen;animation:rkSpin 9s linear infinite,rkBreath 1.6s ease-in-out infinite}',
    '.rkb .l2head{left:32%;top:39.5%;width:36%;height:36%;border-radius:50%;background:radial-gradient(circle,#fff 0,rgba(210,250,255,.95) 18%,rgba(90,190,255,.45) 40%,rgba(60,140,255,0) 66%);mix-blend-mode:screen;animation:rkCore 1.6s ease-in-out infinite}',
    '.rkb .l2wave{left:35%;top:42.5%;width:30%;height:30%;border-radius:50%;border:2px solid rgba(200,245,255,.95);box-shadow:0 0 10px rgba(120,210,255,.9),inset 0 0 10px rgba(120,210,255,.7);mix-blend-mode:screen;opacity:0;animation:rkWave2 2.2s ease-out infinite}',
    '@keyframes rkWave2{0%{transform:scale(.4);opacity:1}70%{opacity:.5}100%{transform:scale(2.3);opacity:0}}',
    '.rkb .shard{width:4.2%;height:6.4%;margin:-3.2% -2.1%;background:linear-gradient(135deg,#e9fcff,#5fd0ff 45%,#2f7dff);clip-path:polygon(50% 0,100% 45%,55% 100%,0 55%);filter:drop-shadow(0 0 4px #6fd6ff);opacity:0;animation:rkShard 2.4s ease-out infinite}',
    '@keyframes rkShard{0%{opacity:0;transform:translate(0,0) rotate(0) scale(.6)}8%,70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(1)}}',
    '.rkb .y4pulse>img,.rkb .y4flow>div,.rkb .y4fr>div{position:absolute}',
    '.rkb .y4pulse{animation:rkPulse 2.6s ease-in-out infinite}',
    '@keyframes rkPulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.12) saturate(1.1)}}',
    '.rkb .core{-webkit-mask:radial-gradient(circle,#000 46%,transparent 51%);mask:radial-gradient(circle,#000 46%,transparent 51%)}',
    '.rkb .fire{-webkit-mask:radial-gradient(circle,transparent 40%,#000 48%);mask:radial-gradient(circle,transparent 40%,#000 48%)}',
    '.rkb .fire2{opacity:0;animation:rkX 2.6s ease-in-out infinite;-webkit-mask:radial-gradient(circle,transparent 40%,#000 48%);mask:radial-gradient(circle,transparent 40%,#000 48%)}',
    '@keyframes rkX{0%,100%{opacity:0}50%{opacity:.85}}',
    '.rkb .fl{animation:rkFl 1.2s steps(1) infinite}',
    '.rkb .fl.b{transform:scaleX(-1);animation-delay:-.6s}',
    '@keyframes rkFl{0%{opacity:1;transform:scale(1)}25%{opacity:.75;transform:scale(1.04) rotate(2deg)}50%{opacity:.95;transform:scale(.98) rotate(-1deg)}75%{opacity:.7;transform:scale(1.03)}}',
    '.rkb .fl.b{animation-name:rkFlB}',
    '@keyframes rkFlB{0%{opacity:.6;transform:scaleX(-1) scale(1.02)}25%{opacity:.95;transform:scaleX(-1) scale(.97)}50%{opacity:.7;transform:scaleX(-1) scale(1.05) rotate(3deg)}75%{opacity:1;transform:scaleX(-1)}}',
    '.rkb .dust{width:3%;height:3%;border-radius:50%;background:#fff;box-shadow:0 0 6px 2px rgba(255,255,255,.8);animation:rkDust 5s linear infinite;opacity:0}',
    '.rkb .dust.g{background:#ffe08a;box-shadow:0 0 6px 2px rgba(255,200,80,.9)}',
    '@keyframes rkDust{0%{opacity:0;transform:translate(0,0)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}',
    '.rkb .halo{left:2%;top:2%;width:96%;height:96%;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,215,120,0),rgba(255,215,120,.55),rgba(255,215,120,0) 30%,rgba(255,215,120,.45) 55%,rgba(255,215,120,0) 75%,rgba(255,215,120,.5),rgba(255,215,120,0));filter:blur(6px);animation:rkSpin 14s linear infinite}',
    '.rkb .planet{left:29%;top:29%;width:42%;height:42%;border-radius:50%;overflow:hidden;box-shadow:inset -10px -8px 22px rgba(40,20,90,.65),inset 6px 6px 16px rgba(255,255,255,.35)}',
    '.rkb .planet img{position:absolute}','.rkb .planet i{position:absolute;left:0;top:0;width:200%;height:100%;background-size:50% 100%;background-repeat:repeat-x;animation:rkRot 24s linear infinite;opacity:.55;mix-blend-mode:soft-light}',
    '@keyframes rkRot{to{transform:translateX(-50%)}}',
    '.rkb .ring{left:-4%;top:-4%;width:108%;height:108%;transform:rotate(-14deg)}',
    '.rkb .ring img{animation:rkRingFlow 3s ease-in-out infinite}',
    '@keyframes rkRingFlow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.5) drop-shadow(0 0 4px #fff)}}',
    '.rkb .orb{left:50%;top:50%;width:0;height:0;transform:rotate(-14deg)}',
    '.rkb .moon{position:absolute;border-radius:50%;background-size:200% 100%;animation:rkOrbit var(--t) linear infinite}',
    '@keyframes rkOrbit{0%{transform:translate(calc(var(--r)*-1),0) scale(.8);z-index:1}25%{transform:translate(0,calc(var(--r)*.32)) scale(1.05);z-index:3}50%{transform:translate(var(--r),0) scale(.8);z-index:3}50.1%{z-index:0}75%{transform:translate(0,calc(var(--r)*-.32)) scale(.6);z-index:0}100%{transform:translate(calc(var(--r)*-1),0) scale(.8);z-index:0}}',
    '.rkb .chase{left:8%;top:8%;width:84%;height:84%;animation:rkSpin 6s linear infinite}',
    '.rkb .chase b{position:absolute;width:5%;height:5%;border-radius:50%;background:#fff6d0;box-shadow:0 0 8px 3px rgba(255,220,120,.9)}',
    '.rkb .bolt{left:0;top:0;width:100%;height:100%;opacity:0}',
    '.rkb .bolt.on{animation:rkBolt .5s steps(1)}',
    '@keyframes rkBolt{0%{opacity:1}20%{opacity:.2}40%{opacity:1}70%{opacity:0}}',
    '.rkb .meteor{width:30%;height:2%;background:linear-gradient(90deg,transparent,#fff);border-radius:2px;opacity:0;transform:rotate(25deg)}',
    '.rkb .meteor.on{animation:rkMet 1.1s ease-in forwards}',
    '@keyframes rkMet{0%{opacity:0;left:-30%;top:5%}15%{opacity:1}100%{opacity:0;left:90%;top:55%}}',
    '.rkb .burst{left:50%;top:50%;width:0;height:0}',
    '.rkb .burst i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff3c4;box-shadow:0 0 8px 3px rgba(255,220,120,.9);animation:rkBurst .9s ease-out forwards}',
    '@keyframes rkBurst{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}',
    '.rkb.fast .moon{animation-duration:calc(var(--t)/4)}',
    '@media (prefers-reduced-motion:reduce){.rkb *,.rkb *:before,.rkb *:after{animation:none!important}.rkb .fxonly{display:none}}',
    '.rkpromo{position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(30,20,60,.92),rgba(5,5,15,.97));color:#fff;font-size:22px;font-weight:700;text-align:center;animation:rkFade .4s ease-out}',
    '.rkpromo .rkb{animation:rkPop 1.4s cubic-bezier(.2,1.4,.4,1)}',
    '.rkpromo .rays{position:absolute;width:140vmin;height:140vmin;background:repeating-conic-gradient(rgba(255,230,150,.16) 0 8deg,transparent 8deg 22deg);animation:rkSpin 18s linear infinite;pointer-events:none}',
    '@keyframes rkPop{0%{transform:scale(.1) rotate(-200deg);opacity:0}60%{transform:scale(1.15) rotate(10deg);opacity:1}100%{transform:scale(1) rotate(0)}}',
    '@keyframes rkFade{from{opacity:0}}',
    '.rkpromo.up{background:radial-gradient(circle at 50% 42%,var(--bg) 0,transparent 55%),radial-gradient(circle at 50% 42%,rgb(16,12,36) 0,rgb(5,5,14) 100%)}',
    '.rkpromo.up .rays{-webkit-mask:radial-gradient(circle,#000 12%,rgba(0,0,0,.55) 34%,transparent 62%);mask:radial-gradient(circle,#000 12%,rgba(0,0,0,.55) 34%,transparent 62%);background:repeating-conic-gradient(var(--ray) 0 7deg,transparent 7deg 22deg);opacity:0;animation:rkRayIn 1.2s ease-out .1s forwards,rkSpin 24s linear infinite}',
    '.rkpromo.up .rays.r2{width:150vmin;height:150vmin;background:repeating-conic-gradient(var(--ray2) 0 2deg,transparent 2deg 11deg);animation:rkRayIn 1.6s ease-out .5s forwards,rkSpin 40s linear infinite reverse}',
    '@keyframes rkRayIn{from{opacity:0;transform:scale(.6)}to{opacity:1}}',
    '.rkpromo.up .stage{position:relative;display:flex;align-items:center;justify-content:center}',
    '.rkpromo.up .halo{position:absolute;left:50%;top:50%;width:118%;height:118%;margin:-59% 0 0 -59%;border-radius:50%;background:radial-gradient(circle,var(--c) 0,transparent 66%);opacity:0;animation:rkHalo 1.2s ease-out var(--hd) forwards,rkHaloB 3.6s ease-in-out calc(var(--hd) + 1.2s) infinite}',
    '@keyframes rkHalo{0%{opacity:0;transform:scale(.4)}60%{opacity:var(--hp)}100%{opacity:var(--ho)}}',
    '@keyframes rkHaloB{0%,100%{opacity:var(--ho)}50%{opacity:calc(var(--ho) * .6)}}',
    '.rkpromo.up .stage .rkb{animation:rkPop2 var(--pd) cubic-bezier(.2,1.35,.4,1) var(--bd) both}',
    '@keyframes rkPop2{0%{transform:scale(.2) rotate(-28deg);opacity:0;filter:brightness(2.2)}55%{transform:scale(1.08) rotate(3deg);opacity:1;filter:brightness(1.35)}100%{transform:none;filter:none}}',
    '.rkpromo.up .ring{position:absolute;left:50%;top:50%;width:70%;height:70%;margin:-35% 0 0 -35%;border-radius:50%;border:2px solid var(--c);box-shadow:0 0 14px var(--c),inset 0 0 10px var(--c);opacity:0;animation:rkRing 1.5s cubic-bezier(.15,.6,.3,1) var(--rd) forwards}',
    '@keyframes rkRing{0%{opacity:.9;transform:scale(.7)}100%{opacity:0;transform:scale(2.3)}}',
    '.rkpromo.up .orbit{position:absolute;left:50%;top:50%;width:132%;height:132%;margin:-66% 0 0 -66%;border-radius:50%;border:1px solid var(--c2);opacity:0;animation:rkOrbIn 1.4s ease-out 1s forwards,rkSpin 30s linear infinite}',
    '.rkpromo.up .orbit:before,.rkpromo.up .orbit:after{content:"";position:absolute;left:50%;top:-3px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#fff8e0;box-shadow:0 0 8px 2px var(--c2)}',
    '.rkpromo.up .orbit:after{top:auto;bottom:-3px}',
    '@keyframes rkOrbIn{from{opacity:0;transform:scale(.85)}to{opacity:.7}}',
    '.rkpromo.up .glint{position:absolute;width:18px;height:18px;margin:-9px;opacity:0;animation:rkGlint 2.8s ease-in-out infinite}',
    '.rkpromo.up .glint:before,.rkpromo.up .glint:after{content:"";position:absolute;left:8px;top:0;width:2px;height:18px;border-radius:1px;background:linear-gradient(transparent,#fff,transparent)}',
    '.rkpromo.up .glint:after{transform:rotate(90deg)}',
    '@keyframes rkGlint{0%,100%{opacity:0;transform:scale(.3) rotate(-15deg)}18%{opacity:1;transform:scale(1) rotate(0)}40%{opacity:0;transform:scale(.3) rotate(15deg)}}',
    '.rkpromo.up .mote{position:absolute;bottom:-4vh;width:4px;height:4px;border-radius:50%;background:var(--c2);box-shadow:0 0 6px 1px var(--c2);opacity:0;animation:rkMote 7s linear infinite}',
    '@keyframes rkMote{0%{opacity:0;transform:translateY(0)}15%{opacity:.8}85%{opacity:.5}100%{opacity:0;transform:translateY(-70vh)}}',
    '.rkpromo.up .tag{position:relative;margin-top:20px;font-size:14px;letter-spacing:6px;padding-left:6px;color:var(--c2);opacity:.9;animation:rkUp .6s ease-out var(--td) both}',
    '.rkpromo.up .name{position:relative;margin-top:4px;font-size:30px;letter-spacing:3px;text-shadow:0 0 14px var(--c),0 2px 4px rgba(0,0,0,.6);animation:rkUp .7s ease-out calc(var(--td) + .12s) both}',
    '.rkpromo.up .name small{font-size:20px;margin-left:8px;opacity:.85}',
    '.rkpromo.up.t5 .name{background:linear-gradient(100deg,#fff6d8 0,#ffe08a 35%,#fffdf2 50%,#ffe08a 65%,#fff6d8 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 0 10px rgba(255,214,120,.55));animation:rkUp .7s ease-out calc(var(--td) + .12s) both,rkGold 3.2s ease-in-out calc(var(--td) + 1s) infinite}',
    '.rkpromo.up.t5 .name small{color:#fff6d8;-webkit-text-fill-color:#fff6d8}',
    '@keyframes rkGold{0%,100%{background-position:100% 0}50%{background-position:0 0}}',
    '.rkpromo.up .line{position:relative;width:120px;height:1px;margin-top:10px;background:linear-gradient(90deg,transparent,var(--c2),transparent);animation:rkLine .8s ease-out calc(var(--td) + .3s) both}',
    '@keyframes rkLine{from{transform:scaleX(0);opacity:0}}',
    '.rkpromo.up .hint{position:relative;margin-top:14px;font-size:13px;font-weight:400;opacity:.65;animation:rkUp .6s ease-out calc(var(--td) + .9s) both}',
    '@keyframes rkUp{from{opacity:0;transform:translateY(10px)}}',
    '@media (prefers-reduced-motion:reduce){.rkpromo.up,.rkpromo.up *,.rkpromo.up *:before,.rkpromo.up *:after{animation:none!important}.rkpromo.up .rays{opacity:.6}.rkpromo.up .halo{opacity:var(--ho)}.rkpromo.up .orbit{opacity:.6}.rkpromo.up .ring,.rkpromo.up .glint,.rkpromo.up .mote{display:none}}',
    '.rkpromo.down{background:radial-gradient(circle,rgba(25,30,45,.92),rgba(5,5,10,.97))}',
    '.rkpromo .old{animation:rkDrop 1.6s ease-in forwards}',
    '@keyframes rkDrop{0%{transform:none;filter:none}35%{transform:translate(-3px,0) rotate(-3deg);filter:grayscale(.6)}45%{transform:translate(3px,0) rotate(3deg)}100%{transform:translateY(60px) scale(.6);opacity:0;filter:grayscale(1)}}',
    '.rkpromo .new{position:absolute;opacity:0;animation:rkRise 1s ease-out 1.4s forwards}',
    '@keyframes rkRise{from{opacity:0;transform:translateY(-30px) scale(.8)}to{opacity:1;transform:none}}',
    '.rkpromo .crack{position:absolute;width:100%;height:100%;left:0;top:0;opacity:0;animation:rkCrack 1.6s steps(1) forwards}',
    '@keyframes rkCrack{0%{opacity:0}30%{opacity:1}100%{opacity:1}}',
    '.rkpromo .subup{animation:rkSub 1s ease-out}',
    '@keyframes rkSub{0%{transform:scale(1)}40%{transform:scale(1.12);filter:brightness(1.6)}100%{transform:scale(1)}}'
  ].join('\n');
  document.head.appendChild(s);
}
/* 火焰流動用的 SVG 濾鏡（全頁只放一份）：兩組不同頻率的擾動交替淡入淡出，看起來像火舌一直往上竄 */
function rkFireDefs() {
  if (document.getElementById('rk-fire')) return;
  var d = document.createElement('div'); d.id = 'rk-fire'; d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = '<svg width="0" height="0"><defs>' +
    '<filter id="rkFire" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.045" numOctaves="2" seed="3" result="n"><animate attributeName="baseFrequency" dur="3.2s" values="0.018 0.045;0.022 0.06;0.018 0.045" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<filter id="rkFire2" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.024 0.05" numOctaves="2" seed="9" result="n"><animate attributeName="baseFrequency" dur="2.4s" values="0.024 0.05;0.02 0.07;0.024 0.05" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<filter id="rkLava" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="5" result="n"><animate attributeName="baseFrequency" dur="9s" values="0.012;0.017;0.012" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="B"/></filter>' +
    '<filter id="rkLava2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n"><animate attributeName="baseFrequency" dur="6s" values="0.02;0.014;0.02" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="G" yChannelSelector="R"/></filter>' +
    '<filter id="rkCorona" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="2" result="n"><animate attributeName="baseFrequency" dur="1.4s" values="0.06;0.09;0.06" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<filter id="rkFlow" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="7" result="n"><animate attributeName="baseFrequency" dur="2.5s" values="0.05;0.07;0.05" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<filter id="rkLava3" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="5" result="n"><animate attributeName="baseFrequency" dur="3.5s" values="0.022;0.03;0.022" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="B"/></filter>' +
    '<filter id="rkLava4" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="n"><animate attributeName="baseFrequency" dur="2.6s" values="0.03;0.022;0.03" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="G" yChannelSelector="R"/></filter>' +
    '<filter id="rkDisc" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="2" seed="4" result="n"><animate attributeName="baseFrequency" dur="2.2s" values="0.012 0.05;0.02 0.07;0.012 0.05" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '</defs></svg>';
  document.body.appendChild(d);
}
function rkMk(tag, cls, css) { var e = document.createElement(tag); if (cls) e.className = cls; if (css) e.style.cssText = css; return e; }
function rkImg(src, cls, css) { var i = rkMk('img', cls, css); i.src = src; i.alt = ''; i.draggable = false; return i; }
function rkTimer(el, fn, a, b) { /* 隨機間隔重播；元素離開畫面就停 */
  (function loop() { setTimeout(function () { if (!document.body.contains(el)) return; fn(); loop(); }, a + Math.random() * (b - a)); })();
}
function rkBadge(tier, size, opt) {
  rkCss(); opt = opt || {}; var B = opt.base || RK_BASE, full = !!opt.full;
  var w = rkMk('div', 'rkb', 'width:' + size + 'px;height:' + size + 'px');
  w.setAttribute('role', 'img'); w.setAttribute('aria-label', RK_NAMES[tier] + '牌位徽章');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!full || reduce || tier === 0 || tier === 2) {
    w.appendChild(rkImg(B + (tier === 1 ? 'b2n' : tier === 3 ? 'b4n' : tier === 4 ? 'b5n' : 'b' + (tier + 1)) + '.webp'));
    if (tier >= 1) w.appendChild(rkMk('div', 'sheen fxonly'));
    if (full && tier === 2) {
      w.insertBefore(rkMk('div', 'breath fxonly'), w.firstChild);
      [[22, 20, 0], [70, 26, -.8], [48, 72, -1.6]].forEach(function (p) { w.appendChild(rkMk('div', 'tw fxonly', 'left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:' + p[2] + 's')); });
    }
    return w;
  }
  if (tier === 1) { /* 流光（老師 11/29 選 C 原稿浮誇 A「玻璃爆裂」）：光球脈動、速度線旋轉、衝擊波一圈圈擴散、玻璃碎片往外噴、反光 */
    w.appendChild(rkImg(B + 'b2n.webp'));
    w.appendChild(rkMk('div', 'l2rays'));
    w.appendChild(rkMk('div', 'l2wave'));
    w.appendChild(rkMk('div', 'l2wave', 'animation-delay:-1.1s'));
    w.appendChild(rkMk('div', 'l2head'));
    for (var k = 0; k < 14; k++) { var t = k / 14 * 6.283 + .2, d = size * (.42 + (k % 3) * .08); w.appendChild(rkMk('div', 'shard', 'left:50%;top:57.5%;--dx:' + Math.round(Math.cos(t) * d) + 'px;--dy:' + Math.round(Math.sin(t) * d) + 'px;--r:' + (k % 2 ? 260 : -220) + 'deg;animation-delay:' + (-k * .17).toFixed(2) + 's')); }
    w.appendChild(rkMk('div', 'sheen'));
    return w;
  }
  if (tier === 3) { /* 曜日（老師 11/29 選 A＋C 第1版，動畫定「火星版」：不要背景光芒）：破框熔岩太陽＋環間岩漿槽。
     圖層：b4n 底圖 → 岩漿槽 y4c 繞圈流動 → 槽內亮帶 y4g → 太陽 y4s 表面翻滾、邊緣熱氣晃動 → 尖角 y4p 固定；後面熱光脈動 */
    rkFireDefs();
    w.appendChild(rkMk('div', 'y4heat'));
    w.appendChild(rkImg(B + 'b4n.webp'));
    w.appendChild(rkImg(B + 'y4c.webp', 'y4c'));
    w.appendChild(rkImg(B + 'y4g.webp', 'y4g'));
    var sun = rkMk('div', 'y4pulse', 'left:0;top:0;width:100%;height:100%');
    sun.appendChild(rkImg(B + 'y4s.webp', 'y4s'));
    sun.appendChild(rkImg(B + 'y4s.webp', 'y4s2'));
    w.appendChild(sun);
    var fl = rkMk('div', 'y4flow'); fl.style.webkitMaskImage = fl.style.maskImage = 'url(' + B + 'y4m.png)';
    var fr = rkMk('div', 'y4fr'), ft = rkMk('div', 'y4ft'); ft.style.backgroundImage = 'url(' + B + 'y4f.png)';
    fr.appendChild(ft); fl.appendChild(fr); w.appendChild(fl); /* 太陽表面的岩漿紋往右上破框處流出去 */
    w.appendChild(rkImg(B + 'y4p.webp'));
    /* 火星：從右上破框處不斷往外噴、往上飄 */
    for (var e = 0; e < 16; e++) {
      var ea = (-85 + e * 5.6 + (e % 3) * 2) * Math.PI / 180, ex = 54.4 + 31 * Math.cos(ea), ey = 44 + 31 * Math.sin(ea), el = size * (.18 + (e % 4) * .06);
      w.appendChild(rkMk('div', 'ember', 'z-index:5;left:' + ex.toFixed(1) + '%;top:' + ey.toFixed(1) + '%;--dx:' + Math.round(Math.cos(ea) * el) + 'px;--dy:' + Math.round(Math.sin(ea) * el - size * .12) + 'px;animation-delay:' + (-e * .37).toFixed(2) + 's;animation-duration:' + (2 + (e % 4) * .35) + 's'));
    }
    /* 每 4～6 秒一次噴發：閃光＋衝擊波＋岩漿碎粒，太陽一起變亮 */
    rkTimer(w, function () {
      var er = rkMk('div', 'erupt'); er.appendChild(rkMk('b')); er.appendChild(rkMk('u'));
      for (var k = 0; k < 12; k++) { var t = (-120 + k * 13) * Math.PI / 180, d = size * (.25 + Math.random() * .25); er.appendChild(rkMk('i', '', '--dx:' + Math.round(Math.cos(t) * d) + 'px;--dy:' + Math.round(Math.sin(t) * d) + 'px;animation-delay:' + (Math.random() * .15).toFixed(2) + 's')); }
      w.appendChild(er); sun.className = 'y4pulse'; void sun.offsetWidth; sun.className = 'y4pulse y4hot';
      setTimeout(function () { if (er.parentNode) er.parentNode.removeChild(er); }, 1400);
    }, 4000, 6000);
    return w;
  }
  if (tier === 4) { rkFireDefs(); /* 星河（老師 11/29 選「光芒爆發＋雙噴流」合併 2）：核心光芒呼吸＋旋轉光束、星盤上下兩半反向流動（看起來在轉）、雙噴流光團往外射、每 3～5 秒噴流爆亮、星點閃爍、星屑 */
    w.appendChild(rkImg(B + 'b5n.webp'));
    w.appendChild(rkMk('div', 'g5rays'));
    w.appendChild(rkImg(B + 'g5d.webp', 'g5d')); /* 星盤本體：擾動讓整條星雲流動 */
    var band = rkMk('div', 'g5band');
    ['u', 'd'].forEach(function (c) { var t = rkMk('i', c); t.style.backgroundImage = 'url(' + B + 'g5f.png)'; band.appendChild(t); });
    for (var gi = 0; gi < 4; gi++) band.appendChild(rkMk('s', gi % 2 ? 'b' : '', 'animation-delay:' + (-gi * .6) + 's'));
    w.appendChild(band);
    var jet = rkMk('div', 'g5jet'); jet.appendChild(rkMk('div', 'glow'));
    ['r', 'l'].forEach(function (c) { var h = rkMk('div', 'h ' + c); h.appendChild(rkMk('b')); h.appendChild(rkMk('b')); jet.appendChild(h); });
    w.appendChild(jet);
    w.appendChild(rkMk('div', 'g5core'));
    [[22, 30, 0], [78, 70, -.5], [30, 78, -1.1], [70, 22, -1.6], [12, 55, -.8], [88, 42, -1.9], [50, 10, -2.2], [50, 88, -1.4]].forEach(function (p) { w.appendChild(rkMk('div', 'tw', 'left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:' + p[2] + 's')); });
    for (var i = 0; i < 10; i++) { var a = i / 10 * 6.283; w.appendChild(rkMk('div', 'dust', 'left:49%;top:47%;--dx:' + Math.round(Math.cos(a) * size * .55) + 'px;--dy:' + Math.round(Math.sin(a) * size * .55) + 'px;animation-delay:' + (-i * .5) + 's')); }
    rkTimer(w, function () { jet.className = 'g5jet'; void jet.offsetWidth; jet.className = 'g5jet blast'; }, 3000, 5000);
    return w;
  }
  /* 星律 */
  w.appendChild(rkMk('div', 'halo'));
  w.appendChild(rkImg(B + 'f6.webp'));
  var ch = rkMk('div', 'chase'); [0, 90, 180, 270].forEach(function (d) { var r = d / 180 * Math.PI; ch.appendChild(rkMk('b', null, 'left:' + (47.5 + Math.cos(r) * 47) + '%;top:' + (47.5 + Math.sin(r) * 47) + '%')); }); w.appendChild(ch);
  var orb = rkMk('div', 'orb');
  var R = Math.round(size * .5);
  var m1 = rkMk('div', 'moon', 'width:' + Math.round(size * .17) + 'px;height:' + Math.round(size * .17) + 'px;margin:-' + Math.round(size * .085) + 'px;background-image:url(' + B + 'm6a.webp);background-size:100% 100%;--r:' + R + 'px;--t:9s');
  var m2 = rkMk('div', 'moon', 'width:' + Math.round(size * .13) + 'px;height:' + Math.round(size * .13) + 'px;margin:-' + Math.round(size * .065) + 'px;background-image:url(' + B + 'm6b.webp);background-size:100% 100%;--r:' + Math.round(R * .82) + 'px;--t:14s;animation-delay:-6s');
  orb.appendChild(m1); orb.appendChild(m2);
  var back = rkMk('div', null, 'left:0;top:0;width:100%;height:100%;z-index:1'); w.appendChild(back);
  var pl = rkMk('div', 'planet', 'z-index:2'); pl.appendChild(rkImg(B + 'p6.webp', null, 'left:-12%;top:-12%;width:124%;height:124%')); var tx = rkMk('i'); tx.style.backgroundImage = 'url(' + B + 't6.webp)'; pl.appendChild(tx); w.appendChild(pl);
  var rg = rkMk('div', 'ring', 'z-index:2'); rg.appendChild(rkImg(B + 'r6.webp')); w.appendChild(rg);
  orb.style.zIndex = 'auto'; w.appendChild(orb);
  var sh = rkMk('div', 'sheen', 'z-index:4'); w.appendChild(sh);
  for (var j = 0; j < 10; j++) { var t = j / 10 * 6.283; w.appendChild(rkMk('div', 'dust g', 'z-index:5;left:50%;top:50%;--dx:' + Math.round(Math.cos(t) * size * .6) + 'px;--dy:' + Math.round(Math.sin(t) * size * .6) + 'px;animation-delay:' + (-j * .5) + 's;animation-duration:6s')); }
  var bolt = rkMk('div', 'bolt', 'z-index:6');
  bolt.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%"><polyline fill="none" stroke="#fff6c8" stroke-width="1.6" stroke-linejoin="round" style="filter:drop-shadow(0 0 3px #ffd56b)" points=""/></svg>';
  w.appendChild(bolt);
  function zap() {
    var x = 30 + Math.random() * 40, pts = [x + ',4'], y = 4;
    while (y < 92) { y += 10 + Math.random() * 10; x += (Math.random() - .5) * 18; pts.push(x.toFixed(1) + ',' + Math.min(96, y).toFixed(1)); }
    bolt.querySelector('polyline').setAttribute('points', pts.join(' '));
    bolt.className = 'bolt'; void bolt.offsetWidth; bolt.className = 'bolt on';
  }
  var met = rkMk('div', 'meteor', 'z-index:6'); w.appendChild(met);
  function shoot() { met.className = 'meteor'; void met.offsetWidth; met.className = 'meteor on'; }
  rkTimer(w, zap, 6000, 8000);
  setTimeout(function () { rkTimer(w, shoot, 18000, 22000); }, 3000); /* 跟閃電錯開 */
  w.style.pointerEvents = 'auto'; w.style.cursor = 'pointer';
  w.onclick = function () {
    w.classList.add('fast'); zap();
    var bu = rkMk('div', 'burst', 'z-index:7');
    for (var k = 0; k < 14; k++) { var q = k / 14 * 6.283; bu.appendChild(rkMk('i', null, '--dx:' + Math.round(Math.cos(q) * size * .7) + 'px;--dy:' + Math.round(Math.sin(q) * size * .7) + 'px')); }
    w.appendChild(bu);
    setTimeout(function () { w.classList.remove('fast'); if (bu.parentNode) bu.parentNode.removeChild(bu); }, 1600);
  };
  return w;
}
/* 晉級專屬動畫（美術監督版 11/29，以原版「光芒＋徽章彈出＋文字」為基底）：全螢幕播一次，點一下關閉。
   六階共用同一套結構，越高階多一層：0 星塵 光芒＋光暈；1 流光 ＋光環一圈；2 熠星 ＋星芒閃爍；
   3 曜日 ＋第二層細光芒；4 星河 ＋兩圈光環、緩升星點；5 星律 ＋先聚光再登場、金色環軌、金色字。
   不用白閃、震動；減少動態效果時只淡入靜態畫面。 */
var RK_PROMO = [
  { c: 'rgba(160,110,255,.55)', c2: '#c8a8ff', ray: 'rgba(190,160,255,.10)', bg: 'rgba(70,40,130,.45)' },
  { c: 'rgba(90,200,255,.55)', c2: '#a6e6ff', ray: 'rgba(150,220,255,.12)', bg: 'rgba(30,80,140,.45)' },
  { c: 'rgba(60,240,180,.5)', c2: '#a0ffd9', ray: 'rgba(160,255,215,.12)', bg: 'rgba(20,100,90,.45)' },
  { c: 'rgba(255,150,50,.6)', c2: '#ffd08a', ray: 'rgba(255,200,120,.15)', bg: 'rgba(130,60,20,.5)' },
  { c: 'rgba(220,90,255,.55)', c2: '#f2b0ff', ray: 'rgba(240,170,255,.14)', ray2: 'rgba(160,200,255,.10)', bg: 'rgba(100,30,130,.5)' },
  { c: 'rgba(255,220,140,.55)', c2: '#ffe6a0', ray: 'rgba(255,235,170,.17)', ray2: 'rgba(210,190,255,.12)', bg: 'rgba(110,90,150,.5)' }
];
function rkPromo(tier, sub, onDone) {
  rkCss();
  var P = RK_PROMO[tier] || RK_PROMO[0];
  var bd = [.1, .12, .15, .2, .25, .55][tier], pd = [.9, .95, 1, 1.1, 1.2, 1.3][tier];
  var td = bd + pd * .65, rd = bd + pd * .45;
  var o = rkMk('div', 'rkpromo up t' + tier, '--c:' + P.c + ';--c2:' + P.c2 + ';--ray:' + P.ray + ';--ray2:' + (P.ray2 || P.ray) + ';--bg:' + P.bg +
    ';--bd:' + bd + 's;--pd:' + pd + 's;--td:' + td.toFixed(2) + 's;--hd:' + (tier === 5 ? 0 : bd) + 's' +
    ';--hp:' + [.5, .6, .65, .8, .85, .95][tier] + ';--ho:' + [.3, .35, .4, .5, .55, .6][tier]);
  o.appendChild(rkMk('div', 'rays'));
  if (tier >= 3) o.appendChild(rkMk('div', 'rays r2'));
  var k, sz = Math.min(300, Math.round(window.innerWidth * .7));
  if (tier >= 4) for (k = 0; k < (tier === 5 ? 12 : 8); k++) o.appendChild(rkMk('div', 'mote', 'left:' + (6 + (k * 37) % 88) + '%;animation-delay:' + (1 + k * .55).toFixed(2) + 's;animation-duration:' + (6 + (k % 4)) + 's'));
  var st = rkMk('div', 'stage', 'width:' + sz + 'px;height:' + sz + 'px');
  st.appendChild(rkMk('div', 'halo'));
  if (tier === 5) st.appendChild(rkMk('div', 'orbit'));
  for (k = 0; k < [0, 1, 1, 1, 2, 2][tier]; k++) st.appendChild(rkMk('div', 'ring', '--rd:' + (rd + k * .35).toFixed(2) + 's'));
  st.appendChild(rkBadge(tier, sz, { full: true }));
  var G = [[8, 22], [92, 30], [16, 84], [86, 80], [50, -4]];
  if (tier >= 2) for (k = 0; k < [0, 0, 3, 3, 4, 5][tier]; k++) st.appendChild(rkMk('div', 'glint', 'left:' + G[k][0] + '%;top:' + G[k][1] + '%;animation-delay:' + (td + .2 + k * .55).toFixed(2) + 's'));
  o.appendChild(st);
  var t = rkMk('div', 'tag'); t.textContent = tier === 5 ? '晉級・最高牌位' : '晉級'; o.appendChild(t);
  var n = rkMk('div', 'name'); n.textContent = RK_NAMES[tier];
  if (sub) { var s = document.createElement('small'); s.textContent = sub; n.appendChild(s); }
  o.appendChild(n); o.appendChild(rkMk('div', 'line'));
  var h = rkMk('div', 'hint'); h.textContent = '點一下繼續'; o.appendChild(h);
  o.onclick = function (e) { if (e.target.closest && e.target.closest('.rkb')) return; o.parentNode.removeChild(o); if (onDone) onDone(); };
  document.body.appendChild(o);
}

/* 降階動畫：舊徽章裂開、褪色落下，新徽章出現，配鼓勵文字 */
function rkDemote(fromTier, toTier, sub, onDone) {
  rkCss();
  var o = rkMk('div', 'rkpromo down'), sz = Math.min(240, Math.round(window.innerWidth * .6));
  var box = rkMk('div', null, 'position:relative;width:' + sz + 'px;height:' + sz + 'px');
  var old = rkBadge(fromTier, sz, {}); old.classList.add('old'); old.style.position = 'absolute';
  var ck = rkMk('div', 'crack'); ck.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%"><polyline fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.2" points="50,20 46,38 55,47 44,60 52,76"/><polyline fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".9" points="55,47 68,52 72,64"/></svg>';
  old.appendChild(ck);
  var nw = rkBadge(toTier, sz, {}); nw.classList.add('new');
  box.appendChild(old); box.appendChild(nw); o.appendChild(box);
  var t = rkMk('div', null, 'margin-top:18px'); t.textContent = '降到 ' + RK_NAMES[toTier] + (sub ? ' ' + sub : ''); o.appendChild(t);
  var h = rkMk('div', null, 'margin-top:8px;font-size:15px;opacity:.85'); h.textContent = '沒關係，多打幾場排位就能衝回去！'; o.appendChild(h);
  o.onclick = function () { o.parentNode.removeChild(o); if (onDone) onDone(); };
  document.body.appendChild(o);
}
/* 同一牌位內升小階（III→II→I）：徽章亮一下＋小字 */
function rkSubUp(tier, sub, size, onDone) {
  rkCss();
  var o = rkMk('div', 'rkpromo'), b = rkBadge(tier, size || 200, { full: true }); b.classList.add('subup'); o.appendChild(b);
  var t = rkMk('div', null, 'margin-top:16px'); t.textContent = RK_NAMES[tier] + ' ' + sub + '！'; o.appendChild(t);
  o.onclick = function () { o.parentNode.removeChild(o); if (onDone) onDone(); };
  document.body.appendChild(o); setTimeout(function () { if (o.parentNode) o.onclick(); }, 2600);
}
