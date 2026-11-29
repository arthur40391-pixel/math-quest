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
    /* 流光（新：流星雨三連發）：三顆彗頭脈動、星屑順尾巴往左下流、光軌掃過 */
    '.rkb .l2glow{border-radius:50%;background:radial-gradient(circle,#fff 0,rgba(210,250,255,.9) 16%,rgba(90,190,255,.4) 42%,rgba(60,140,255,0) 68%);mix-blend-mode:screen;animation:rkCore 1.8s ease-in-out infinite}',
    '.rkb .l2dust{width:2.2%;height:2.2%;margin:-1.1%;border-radius:50%;background:radial-gradient(circle,#fff 0,rgba(170,235,255,.9) 40%,rgba(90,170,255,0) 75%);opacity:0;animation:rkDust 2.6s ease-out infinite}',
    '@keyframes rkDust{0%{opacity:0;transform:translate(0,0) scale(.6)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}',
    '.rkb .l2glint{height:1.4%;margin-top:-.7%;border-radius:2px;transform-origin:0 50%;background:linear-gradient(90deg,rgba(255,255,255,.95),rgba(150,225,255,.6) 40%,rgba(90,170,255,0));mix-blend-mode:screen;opacity:0;animation:rkGlint 3.2s ease-out infinite}',
    '@keyframes rkGlint{0%,58%{opacity:0;transform:rotate(var(--a)) scaleX(.05)}66%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) scaleX(1)}}',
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
    '.rkb .s3glow{left:13%;top:9%;width:74%;height:74%;border-radius:50%;background:radial-gradient(circle closest-side,rgba(90,255,170,.42) 0,rgba(60,240,160,.22) 55%,rgba(40,220,150,0) 100%);animation:rkGlow3 3.2s ease-in-out infinite}',
    '@keyframes rkGlow3{0%,100%{opacity:.55;transform:scale(.96)}50%{opacity:1;transform:scale(1.03)}}',
    '.rkb .s3rays{left:25%;top:21.2%;width:50%;height:50%;border-radius:50%;background:repeating-conic-gradient(rgba(220,255,232,.95) 0 1.4deg,rgba(120,255,170,0) 3.6deg 22.5deg);-webkit-mask:radial-gradient(circle closest-side,#000 10%,rgba(0,0,0,.6) 50%,transparent 100%);mask:radial-gradient(circle closest-side,#000 10%,rgba(0,0,0,.6) 50%,transparent 100%);mix-blend-mode:screen;animation:rkSpin 16s linear infinite}',
    '.rkb .s3x{left:22%;top:18.2%;width:56%;height:56%;mix-blend-mode:screen;animation:rkSpin 22s linear infinite reverse}',
    '.rkb .s3x:before,.rkb .s3x:after{content:"";position:absolute;left:0;top:49.4%;width:100%;height:1.2%;border-radius:50%;background:linear-gradient(90deg,rgba(160,255,200,0),rgba(220,255,235,.85) 50%,rgba(160,255,200,0));transform:rotate(45deg)}',
    '.rkb .s3x:after{transform:rotate(-45deg)}',
    '.rkb .s3core{left:36%;top:32.2%;width:28%;height:28%;border-radius:50%;background:radial-gradient(circle,#fff 0,rgba(225,255,235,.95) 14%,rgba(110,255,160,.5) 34%,rgba(60,230,140,0) 68%);mix-blend-mode:screen;animation:rkCore 2.2s ease-in-out infinite}',
    '.rkb .s3dot{left:52%;top:48.2%;width:9%;height:9%;margin:-4.5%;border-radius:50%;background:radial-gradient(circle,#fff 0,#f0fff5 22%,rgba(140,255,185,.7) 40%,rgba(80,255,150,0) 70%);mix-blend-mode:screen;animation:rkOrb3 var(--t) linear infinite}',
    '.rkb .s3wave{left:38%;top:34.2%;width:24%;height:24%;border-radius:50%;border:2px solid rgba(175,255,205,.95);box-shadow:0 0 10px rgba(80,255,160,.9),inset 0 0 8px rgba(80,255,160,.6);opacity:0}',
    '.rkb .s3wave.on{animation:rkWave3 1.1s cubic-bezier(.15,.6,.3,1)}',
    '@keyframes rkWave3{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:scale(2.6)}}',
    '.rkb .s3flash{left:24%;top:20.2%;width:52%;height:52%;border-radius:50%;background:radial-gradient(circle,#fff 0,rgba(205,255,222,.85) 18%,rgba(80,255,160,0) 62%);mix-blend-mode:screen;opacity:0}',
    '.rkb .s3flash.on{animation:rkFlash3 .9s ease-out}',
    '@keyframes rkFlash3{0%{opacity:0;transform:scale(.6)}14%{opacity:1;transform:scale(1.1)}100%{opacity:0;transform:scale(1.25)}}',
    '.rkb .s3mote{width:2.2%;height:2.2%;margin:-1.1%;border-radius:50%;background:#eafff2;box-shadow:0 0 5px 2px rgba(90,255,170,.8);opacity:0;animation:rkDust 4.6s ease-out infinite}',
    rkEllKf('rkOrb3', -25, .256, .2),
    '.rkb .s6halo{left:-4%;top:-6%;width:108%;height:108%;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,226,160,0),rgba(255,226,160,.42),rgba(255,226,160,0) 30%,rgba(232,210,255,.35) 55%,rgba(255,226,160,0) 75%,rgba(255,226,160,.4),rgba(255,226,160,0));filter:blur(8px);animation:rkSpin 14s linear infinite}',
    '.rkb .s6rays{left:-17%;top:-19%;width:134%;height:134%;border-radius:50%;background:repeating-conic-gradient(rgba(255,232,170,.6) 0 .7deg,rgba(255,220,140,0) 2deg 15deg);-webkit-mask:radial-gradient(circle closest-side,transparent 48%,#000 58%,rgba(0,0,0,.25) 78%,transparent 96%);mask:radial-gradient(circle closest-side,transparent 48%,#000 58%,rgba(0,0,0,.25) 78%,transparent 96%);animation:rkSpin 32s linear infinite,rkRayB 3.2s ease-in-out infinite}',
    '.rkb .s6rays.b{background:repeating-conic-gradient(rgba(232,220,255,.45) 0 .35deg,rgba(200,180,255,0) .9deg 9deg);animation:rkSpin 48s linear infinite reverse,rkRayB 4.4s ease-in-out -1.6s infinite}',
    '@keyframes rkRayB{0%,100%{opacity:.6}50%{opacity:1}}',
    '.rkb .s6flare{left:5%;top:3%;width:90%;height:90%;border-radius:50%;background:radial-gradient(circle closest-side,rgba(255,250,228,.95),rgba(255,214,120,.6) 45%,rgba(255,200,100,0) 100%);opacity:0}',
    '.rkb .s6flare.on{animation:rkFlare6 1.1s ease-out}',
    '@keyframes rkFlare6{0%{opacity:0;transform:scale(.7)}15%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:scale(1.4)}}',
    '.rkb .s6dial{left:-16%;top:-18%;width:132%;height:132%;animation:rkSpin 90s linear infinite}',
    '.rkb .s6dial .k{animation:rkStar 2.6s ease-in-out infinite}',
    '@keyframes rkStar{0%,100%{opacity:.3}50%{opacity:1}}',
    '.rkb .s6orb{left:0;top:0;width:100%;height:100%;overflow:visible}',
    '.rkb .s6ring{left:-14.8%;top:-15.4%;width:128%;height:128%;transform-origin:50.6% 49.5%;transform:rotate(-14deg);-webkit-clip-path:inset(0 0 50.5% 0);clip-path:inset(0 0 50.5% 0)}',
    '.rkb .s6ring.f{-webkit-clip-path:inset(49.5% 0 0 0);clip-path:inset(49.5% 0 0 0)}',
    '.rkb .s6ring .fl{position:absolute;left:0;top:0;width:100%;height:100%;-webkit-mask-size:100% 100%;mask-size:100% 100%;mix-blend-mode:screen}',
    '.rkb .s6ring .fl i{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:50.6% 49.5%;background:conic-gradient(from 0deg at 50.6% 49.5%,rgba(255,230,170,0) 0 40deg,rgba(255,230,170,.85) 84deg,#fff 90deg,rgba(255,255,255,0) 94deg 220deg,rgba(214,196,255,.8) 264deg,#fff 270deg,rgba(255,255,255,0) 274deg);animation:rkSpin 3.6s linear infinite reverse}',
    '.rkb .s6atm{left:17%;top:15%;width:66%;height:66%;border-radius:50%;background:radial-gradient(circle closest-side,rgba(255,240,212,.85) 72%,rgba(220,196,255,.4) 84%,rgba(200,170,255,0) 100%);animation:rkAtm 3.4s ease-in-out infinite}',
    '@keyframes rkAtm{0%,100%{opacity:.5;transform:scale(.96)}50%{opacity:1;transform:scale(1.05)}}',
    '.rkb .s6pl{left:25%;top:23%;width:50%;height:50%;border-radius:50%;overflow:hidden}',
    '.rkb .s6pl img{position:absolute;left:-39.6%;top:-37.7%;width:181%;height:181%}',
    '.rkb .s6pl i{position:absolute;left:0;top:0;width:200%;height:100%;background-size:50% 100%;background-repeat:repeat-x;animation:rkRot 24s linear infinite;opacity:.5;mix-blend-mode:soft-light}',
    '@keyframes rkRot{to{transform:translateX(-50%)}}',
    '.rkb .s6pl b{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:50%;background:radial-gradient(circle closest-side,rgba(255,255,255,0) 86%,rgba(236,224,255,.4) 97%,rgba(255,255,255,0) 100%),radial-gradient(circle at 34% 28%,rgba(255,255,255,0) 40%,rgba(30,14,74,.62) 100%)}',
    '.rkb .s6hit{left:25%;top:23%;width:50%;height:50%;border-radius:50%;background:radial-gradient(circle at 50% 22%,#fff,rgba(255,236,180,.75) 35%,rgba(255,220,150,0) 75%);mix-blend-mode:screen;opacity:0}',
    '.rkb .s6hit.on{animation:rkHit 1s ease-out}',
    '@keyframes rkHit{0%{opacity:0}10%{opacity:1}30%{opacity:.5}40%{opacity:.9}100%{opacity:0}}',
    '.rkb .s6shock{left:30%;top:28%;width:40%;height:40%;border-radius:50%;border:2px solid rgba(255,232,170,.95);box-shadow:0 0 12px rgba(255,210,120,.9),inset 0 0 8px rgba(255,210,120,.6);opacity:0}',
    '.rkb .s6shock.on{animation:rkShock6 1.1s cubic-bezier(.15,.6,.3,1)}',
    '@keyframes rkShock6{0%{opacity:1;transform:scale(.7)}100%{opacity:0;transform:scale(2.6)}}',
    '.rkb .s6m{left:50%;top:48%;border-radius:50%;background-size:100% 100%;animation:rkOrb6 var(--t) linear infinite}',
    '.rkb .s6m.gh{background:radial-gradient(circle,#fff8e0 0,rgba(255,222,150,.85) 35%,rgba(255,200,120,0) 70%)}',
    '.rkb.fast .s6m{animation-duration:calc(var(--t)/4)}',
    '.rkb .chase{left:8%;top:6%;width:84%;height:84%;animation:rkSpin 6s linear infinite}',
    '.rkb .chase b{position:absolute;width:5%;height:5%;border-radius:50%;background:#fff6d0;box-shadow:0 0 8px 3px rgba(255,220,120,.9)}',
    '.rkb .tw.s6g{width:12%;height:12%;margin:-6%;background:radial-gradient(circle,#fff 0,rgba(255,238,180,.9) 16%,rgba(255,220,140,0) 55%);animation-duration:3.2s}',
    '.rkb .tw.s6g:before,.rkb .tw.s6g:after{background:linear-gradient(transparent,#fff3c4,transparent)}',
    '.rkb .s6bolt{left:0;top:0;width:100%;height:100%;opacity:0;overflow:visible}',
    '.rkb .s6bolt.on{animation:rkBolt6 .75s linear}',
    '@keyframes rkBolt6{0%{opacity:0}4%{opacity:1}14%{opacity:.2}24%{opacity:1}55%{opacity:.85}100%{opacity:0}}',
    '.rkb .s6met{width:36%;height:1.4%;margin-top:-.7%;transform-origin:100% 50%;opacity:0;border-radius:2px;background:linear-gradient(90deg,rgba(255,230,170,0),rgba(255,236,190,.7) 70%,#fff)}',
    '.rkb .s6met:after{content:"";position:absolute;right:-5%;top:-140%;width:11%;height:380%;border-radius:50%;background:radial-gradient(circle,#fff 0,rgba(255,226,150,.8) 30%,rgba(255,220,140,0) 70%)}',
    '.rkb .s6met.on{animation:rkMet6 1.3s ease-in forwards}',
    '@keyframes rkMet6{0%{opacity:0;transform:rotate(var(--a)) translateX(0)}12%,78%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateX(var(--d))}}',
    '.rkb .burst{left:50%;top:48%;width:0;height:0}',
    '.rkb .burst i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff3c4;box-shadow:0 0 8px 3px rgba(255,220,120,.9);animation:rkBurst .9s ease-out forwards}',
    '@keyframes rkBurst{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}',
    rkOrbKf(),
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
    '.rkpromo.up .pillar{position:absolute;left:50%;top:0;width:240px;height:100%;margin-left:-120px;background:linear-gradient(90deg,rgba(255,226,150,0),rgba(255,226,150,.14) 28%,rgba(255,248,226,.5) 50%,rgba(255,226,150,.14) 72%,rgba(255,226,150,0));-webkit-mask:linear-gradient(transparent,#000 12%,#000 50%,transparent 88%);mask:linear-gradient(transparent,#000 12%,#000 50%,transparent 88%);transform-origin:50% 0;opacity:0;pointer-events:none;animation:rkPillar 1.6s ease-out forwards,rkPillarB 4s ease-in-out 1.6s infinite}',
    '@keyframes rkPillar{0%{opacity:0;transform:scaleY(0) scaleX(.2)}30%{opacity:1;transform:scaleY(1) scaleX(.25)}55%{opacity:1;transform:scaleY(1) scaleX(1)}100%{opacity:.5;transform:scaleY(1) scaleX(1)}}',
    '@keyframes rkPillarB{0%,100%{opacity:.5}50%{opacity:.32}}',
    '.rkpromo.up .conv{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff6d8;box-shadow:0 0 8px 3px rgba(255,214,120,.9);opacity:0;animation:rkConv .6s cubic-bezier(.55,0,.9,.5) forwards}',
    '@keyframes rkConv{0%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.5)}25%{opacity:1}88%{opacity:1;transform:translate(0,0) scale(1.1)}100%{opacity:0;transform:translate(0,0) scale(2)}}',
    '.rkpromo.up .flare{position:absolute;left:50%;top:50%;width:250%;height:8px;margin:-4px 0 0 -125%;border-radius:50%;background:linear-gradient(90deg,rgba(255,226,160,0),rgba(255,226,160,.45) 30%,#fff 50%,rgba(255,226,160,.45) 70%,rgba(255,226,160,0));opacity:0;pointer-events:none;animation:rkFlareS 1.2s ease-out var(--fd) forwards}',
    '.rkpromo.up .flare:before{content:"";position:absolute;left:50%;top:50%;width:5px;height:6000%;margin:-3000% 0 0 -2.5px;border-radius:50%;background:linear-gradient(rgba(255,226,160,0),#fff 50%,rgba(255,226,160,0))}',
    '@keyframes rkFlareS{0%{opacity:0;transform:scaleX(.1)}18%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1.3)}}',
    '.rkpromo.up .crown{position:absolute;left:50%;top:50%;width:150%;height:150%;margin:-75% 0 0 -75%;border-radius:50%;background:repeating-conic-gradient(rgba(255,236,180,.5) 0 .6deg,rgba(255,226,150,0) 1.6deg 12deg);-webkit-mask:radial-gradient(circle closest-side,transparent 52%,#000 60%,transparent 100%);mask:radial-gradient(circle closest-side,transparent 52%,#000 60%,transparent 100%);opacity:0;pointer-events:none;animation:rkCrownIn 1.4s ease-out var(--fd) forwards,rkSpin 60s linear infinite}',
    '@keyframes rkCrownIn{0%{opacity:0;transform:scale(.6)}35%{opacity:1}100%{opacity:.55;transform:scale(1)}}',
    '@media (prefers-reduced-motion:reduce){.rkpromo.up,.rkpromo.up *,.rkpromo.up *:before,.rkpromo.up *:after{animation:none!important}.rkpromo.up .rays{opacity:.6}.rkpromo.up .halo{opacity:var(--ho)}.rkpromo.up .orbit{opacity:.6}.rkpromo.up .pillar{opacity:.4}.rkpromo.up .crown{opacity:.5}.rkpromo.up .ring,.rkpromo.up .glint,.rkpromo.up .mote,.rkpromo.up .conv,.rkpromo.up .flare{display:none}}',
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
  if (!full || reduce || tier === 0) {
    w.appendChild(rkImg(B + (tier === 1 ? 'b2m' : tier === 3 ? 'b4n' : tier === 4 ? 'b5n' : 'b' + (tier + 1)) + '.webp'));
    if (tier >= 1) w.appendChild(rkMk('div', 'sheen fxonly', tier === 2 ? 'left:28%;top:24%;width:44%;height:44%' : ''));
    return w;
  }
  if (tier === 2) { /* 熠星（美術監督 11/29 加強）：中央亮星脈動＋星芒旋轉放射、兩顆光點沿綠色環軌繞行（拖光尾）、每 3.5～5 秒亮星爆閃＋綠色衝擊波、星塵往外飄、柔邊綠光呼吸。
     比流光多環軌光點與定時爆閃，比曜日少（不用 SVG 濾鏡、不流動）。座標依 b3：亮星在 (50%,46.2%)，環軌中心 (52%,48.2%)、半長軸 21.5%、傾斜 -25 度 */
    w.appendChild(rkMk('div', 's3glow'));
    w.appendChild(rkImg(B + 'b3.webp'));
    w.appendChild(rkMk('div', 's3rays'));
    w.appendChild(rkMk('div', 's3x'));
    w.appendChild(rkMk('div', 's3core'));
    var r3 = Math.round(size * .215);
    [[0, 5.2], [-2.6, 5.2]].forEach(function (d) { /* 兩顆光點，各帶兩顆漸淡光尾 */
      for (var g = 2; g >= 0; g--) w.appendChild(rkMk('div', 's3dot', '--r:' + r3 + 'px;--t:' + d[1] + 's;animation-delay:' + (d[0] - g * .09).toFixed(2) + 's' + (g ? ';opacity:' + (.6 - g * .2).toFixed(2) + ';width:' + (9 - g * 2) + '%;height:' + (9 - g * 2) + '%;margin:-' + (4.5 - g) + '%' : '')));
    });
    for (var m3 = 0; m3 < 8; m3++) { var a3 = m3 / 8 * 6.283 + .4; w.appendChild(rkMk('div', 's3mote', 'left:' + (50 + Math.cos(a3) * 8).toFixed(1) + '%;top:' + (46.2 + Math.sin(a3) * 8).toFixed(1) + '%;--dx:' + Math.round(Math.cos(a3) * size * .34) + 'px;--dy:' + Math.round(Math.sin(a3) * size * .34) + 'px;animation-delay:' + (-m3 * .58).toFixed(2) + 's')); }
    [[31, 30, 0], [69, 27, -.8], [38, 67, -1.6], [66, 63, -2.1]].forEach(function (p) { w.appendChild(rkMk('div', 'tw', 'left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:' + p[2] + 's')); });
    var fl3 = rkMk('div', 's3flash'), wv3 = rkMk('div', 's3wave'); w.appendChild(fl3); w.appendChild(wv3);
    w.appendChild(rkMk('div', 'sheen', 'left:28%;top:24%;width:44%;height:44%')); /* 反光只掃在玻璃面上，不超出框 */
    rkTimer(w, function () { fl3.className = 's3flash'; wv3.className = 's3wave'; void fl3.offsetWidth; fl3.className = 's3flash on'; wv3.className = 's3wave on'; }, 3500, 5000);
    return w;
  }
  if (tier === 1) { /* 流光（老師 11/29 改選「流星雨三連發」）：一大兩小三顆彗星斜向衝出，彗頭脈動、星屑順尾巴往左下流、光軌依序掃過、反光 */
    w.appendChild(rkImg(B + 'b2m.webp'));
    var hs = [[83, 25, 24, 0], [53, 26, 13, -.7], [72, 53, 13, -1.2]]; /* 彗頭 x%、y%、光球大小%、動畫延遲 */
    var ang = Math.atan2(.56, -.83);
    hs.forEach(function (h, n) {
      w.appendChild(rkMk('div', 'l2glow', 'left:' + (h[0] - h[2] / 2) + '%;top:' + (h[1] - h[2] / 2) + '%;width:' + h[2] + '%;height:' + h[2] + '%;animation-delay:' + h[3] + 's'));
      w.appendChild(rkMk('div', 'l2glint', 'left:' + h[0] + '%;top:' + h[1] + '%;width:' + (n ? 30 : 44) + '%;--a:' + (ang * 57.3).toFixed(1) + 'deg;animation-delay:' + (n * 1.05) + 's'));
      for (var q = 0; q < (n ? 4 : 6); q++) {
        var L = size * (.14 + q % 3 * .07), sp = (q % 2 ? .06 : -.05) * size;
        w.appendChild(rkMk('div', 'l2dust', 'left:' + h[0] + '%;top:' + h[1] + '%;--dx:' + Math.round(Math.cos(ang) * L - Math.sin(ang) * sp) + 'px;--dy:' + Math.round(Math.sin(ang) * L + Math.cos(ang) * sp) + 'px;animation-delay:' + (-q * .43 - n * .2).toFixed(2) + 's'));
      }
    });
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
  /* 星律（最高階，美術監督 11/29 加強版）：老師定的月光石行星、行星環、兩顆衛星、金色光暈、寶石跑馬燈、金色星塵、星光閃電、流星、點擊加速都保留，再往上加一層：
     金色光冕（兩層反向旋轉的細光芒）＋星律刻度環（星座連線）；行星放大到 50%、外圈大氣光脈動；行星環前後分層（後半在行星後面）、環上有光流跑；
     衛星不再被框擋住並拖金色光尾；閃電改成帶分岔的金色雷擊、打中行星時行星亮起＋衝擊波＋光冕爆亮（約 4.5～6.5 秒一次）；流星約 9～13 秒一次、方向隨機、偶爾雙流星。
     圖層高度：光冕／刻度環 → 框 1 → 環後半、衛星在後 2 → 行星 3 → 環前半 4 → 衛星在前 5 → 閃光、星塵 6 → 閃電、流星 7 */
  w.style.isolation = 'isolate';
  w.appendChild(rkMk('div', 's6rays b'));
  w.appendChild(rkMk('div', 's6rays'));
  w.appendChild(rkMk('div', 's6halo'));
  var flare = rkMk('div', 's6flare'); w.appendChild(flare);
  var dial = rkMk('div', 's6dial'), ds = '', da = [12, 58, 101, 147, 196, 238, 283, 329], k;
  for (k = 0; k < da.length; k++) {
    var dr = da[k] * Math.PI / 180, x1 = (54 * Math.cos(dr)).toFixed(1), y1 = (54 * Math.sin(dr)).toFixed(1), dr2 = dr + (k % 2 ? .1 : -.08), x2 = (60.5 * Math.cos(dr2)).toFixed(1), y2 = (60.5 * Math.sin(dr2)).toFixed(1);
    ds += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="rgba(255,226,160,.55)" stroke-width=".3"/>' +
      '<circle cx="' + x2 + '" cy="' + y2 + '" r=".7" fill="#fff3cf"/>' +
      '<circle' + (k % 3 === 0 ? ' class="k" style="animation-delay:' + (-k * .45).toFixed(2) + 's"' : '') + ' cx="' + x1 + '" cy="' + y1 + '" r="' + (k % 3 === 0 ? 1.5 : 1) + '" fill="#fff8e0"/>';
  }
  dial.innerHTML = '<svg viewBox="-66 -66 132 132" width="100%" height="100%"><circle r="52.6" fill="none" stroke="rgba(255,226,160,.35)" stroke-width=".25"/>' +
    '<circle r="54" fill="none" stroke="rgba(255,226,160,.5)" stroke-width="1.4" stroke-dasharray=".3 4.412"/>' + ds + '</svg>';
  w.appendChild(dial);
  w.appendChild(rkImg(B + 'f6.webp', null, 'z-index:1'));
  var ch = rkMk('div', 'chase', 'z-index:1'); [0, 90, 180, 270].forEach(function (d) { var r = d / 180 * Math.PI; ch.appendChild(rkMk('b', null, 'left:' + (47.5 + Math.cos(r) * 47) + '%;top:' + (47.5 + Math.sin(r) * 47) + '%')); }); w.appendChild(ch);
  function orbHalf(front, z) { /* 衛星軌道（細金色虛線），前半在行星前面、後半在後面 */
    var s = rkMk('div', 's6orb', 'z-index:' + z);
    s.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible"><path transform="rotate(-14 50 48)" d="M' + (front ? '100 48A50 16 0 0 1 0 48' : '0 48A50 16 0 0 1 100 48') + '" fill="none" stroke="rgba(255,226,160,' + (front ? '.5' : '.3') + ')" stroke-width=".35" stroke-dasharray=".8 1.6"/></svg>';
    return s;
  }
  function ringHalf(front, z) { /* 行星環：前後兩半各一份，環上有金色／月光色光流繞行 */
    var r = rkMk('div', 's6ring' + (front ? ' f' : ''), 'z-index:' + z); r.appendChild(rkImg(B + 'r6.webp'));
    var fl = rkMk('div', 'fl'); fl.style.webkitMaskImage = fl.style.maskImage = 'url(' + B + 'r6.webp)'; fl.appendChild(rkMk('i')); r.appendChild(fl);
    return r;
  }
  w.appendChild(orbHalf(false, 2));
  w.appendChild(ringHalf(false, 2));
  var R = Math.round(size * .5);
  function moon(img, d, r, t, dl) { /* 衛星＋三顆漸淡的光尾 */
    for (var g = 3; g >= 0; g--) {
      var md = Math.round(d * (g ? 1 - g * .2 : 1));
      w.appendChild(rkMk('div', 's6m' + (g ? ' gh' : ''), 'width:' + md + 'px;height:' + md + 'px;margin:-' + Math.round(md / 2) + 'px;--r:' + r + 'px;--t:' + t + 's;animation-delay:' + (dl - g * t * .012).toFixed(2) + 's' + (g ? ';opacity:' + (.62 - g * .16).toFixed(2) : ';background-image:url(' + B + img + ')')));
    }
  }
  moon('m6a.webp', Math.round(size * .15), R, 9, 0);
  moon('m6b.webp', Math.round(size * .115), Math.round(R * .84), 14, -6);
  w.appendChild(rkMk('div', 's6atm', 'z-index:3'));
  var pl = rkMk('div', 's6pl', 'z-index:3'); pl.appendChild(rkImg(B + 'p6.webp')); var tx = rkMk('i'); tx.style.backgroundImage = 'url(' + B + 't6.webp)'; pl.appendChild(tx); pl.appendChild(rkMk('b')); w.appendChild(pl);
  var hit = rkMk('div', 's6hit', 'z-index:3'); w.appendChild(hit);
  w.appendChild(rkMk('div', 'sheen', 'z-index:3;left:25%;top:23%;width:50%;height:50%'));
  w.appendChild(ringHalf(true, 4));
  w.appendChild(orbHalf(true, 4));
  var shock = rkMk('div', 's6shock', 'z-index:6'); w.appendChild(shock);
  [[50, 3, 0], [91, 47, -.9], [9, 47, -1.8], [50, 93, -2.5], [80, 16, -1.3]].forEach(function (p) { w.appendChild(rkMk('div', 'tw s6g', 'z-index:6;left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:' + p[2] + 's')); });
  for (var j = 0; j < 10; j++) { var t = j / 10 * 6.283 + .3; w.appendChild(rkMk('div', 'dust g', 'z-index:6;width:2.2%;height:2.2%;margin:-1.1%;left:' + (50 + Math.cos(t) * 30).toFixed(1) + '%;top:' + (48 + Math.sin(t) * 30).toFixed(1) + '%;--dx:' + Math.round(Math.cos(t) * size * .32) + 'px;--dy:' + Math.round(Math.sin(t) * size * .32) + 'px;animation-delay:' + (-j * .6) + 's;animation-duration:6s')); } /* 金色星塵：從行星外圈往外飄，不蓋住行星 */
  var bolt = rkMk('div', 's6bolt', 'z-index:7'); w.appendChild(bolt);
  function strike(x, y, ex, ey) { /* 一道主閃電（帶一條分岔），三層粗細疊出光暈，不用濾鏡 */
    var pts = [x.toFixed(1) + ',' + y.toFixed(1)], br = [], n = 6, i, px, py;
    for (i = 1; i <= n; i++) {
      var f = i / n; px = x + (ex - x) * f + (i < n ? (Math.random() - .5) * 14 * (1 - f * .6) : 0); py = y + (ey - y) * f + (i < n ? (Math.random() - .5) * 4 : 0);
      pts.push(px.toFixed(1) + ',' + py.toFixed(1));
      if (i === 2) { var bx = px, by = py, sd = Math.random() < .5 ? -1 : 1; br.push(bx.toFixed(1) + ',' + by.toFixed(1)); for (var q = 1; q <= 3; q++) { bx += sd * (5 + Math.random() * 4); by += (ey > y ? 1 : -1) * (4 + Math.random() * 4); br.push(bx.toFixed(1) + ',' + by.toFixed(1)); } }
    }
    var P = pts.join(' '), Q = br.join(' '), s = '';
    [['rgba(255,206,100,.3)', 5, P], ['rgba(255,206,100,.25)', 3, Q], ['#ffe39a', 2, P], ['#ffe39a', 1.1, Q], ['#fff', .9, P]].forEach(function (L) { s += '<polyline fill="none" stroke="' + L[0] + '" stroke-width="' + L[1] + '" stroke-linejoin="round" stroke-linecap="round" points="' + L[2] + '"/>'; });
    return s;
  }
  function pulse(el, c) { el.className = c; void el.offsetWidth; el.className = c + ' on'; }
  function zap() {
    var s = strike(25 + Math.random() * 50, -8, 47 + Math.random() * 6, 27);
    if (Math.random() < .45) s += strike(25 + Math.random() * 50, 106, 47 + Math.random() * 6, 69); /* 偶爾上下雙擊 */
    bolt.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible">' + s + '</svg>';
    pulse(bolt, 's6bolt'); setTimeout(function () { pulse(hit, 's6hit'); pulse(shock, 's6shock'); pulse(flare, 's6flare'); }, 60);
  }
  var mets = [rkMk('div', 's6met', 'z-index:7'), rkMk('div', 's6met', 'z-index:7')]; w.appendChild(mets[0]); w.appendChild(mets[1]);
  function shoot1(m) {
    var sd = Math.random() < .5 ? 1 : -1, sx = sd > 0 ? -12 + Math.random() * 30 : 82 + Math.random() * 30, sy = -14 + Math.random() * 26, a = sd > 0 ? 18 + Math.random() * 24 : 138 + Math.random() * 24;
    m.style.left = (sx - 36).toFixed(1) + '%'; m.style.top = sy.toFixed(1) + '%'; m.style.setProperty('--a', a.toFixed(0) + 'deg'); m.style.setProperty('--d', Math.round(size * 1.15) + 'px');
    pulse(m, 's6met');
  }
  function shoot() { shoot1(mets[0]); if (Math.random() < .35) setTimeout(function () { shoot1(mets[1]); }, 280); }
  setTimeout(function () { if (document.body.contains(w)) zap(); }, 1600);
  rkTimer(w, zap, 4500, 6500);
  setTimeout(function () { if (!document.body.contains(w)) return; shoot(); rkTimer(w, shoot, 9000, 13000); }, 4200); /* 跟閃電錯開 */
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
/* 沿傾斜橢圓繞行的關鍵影格（熠星環軌光點用）：ang 傾斜角度、ry 短軸比例、sb 後方縮小量 */
function rkEllKf(name, ang, ry, sb) {
  var s = '@keyframes ' + name + '{', a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  for (var i = 0; i <= 16; i++) {
    var p = i / 16 * 2 * Math.PI, x = -Math.cos(p), y = ry * Math.sin(p);
    s += (i * 100 / 16).toFixed(2) + '%{transform:translate(calc(var(--r)*' + (x * ca - y * sa).toFixed(3) + '),calc(var(--r)*' + (x * sa + y * ca).toFixed(3) + ')) scale(' + (1 - sb / 2 + sb / 2 * Math.sin(p)).toFixed(2) + ')}';
  }
  return s + '}';
}
/* 星律衛星公轉：沿傾斜 -14 度的橢圓走（不用外層旋轉，才能讓衛星在行星前後正確穿插），前面大、後面小 */
function rkOrbKf() {
  var s = '@keyframes rkOrb6{', a = -14 * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  for (var i = 0; i <= 24; i++) {
    var p = i / 24 * 2 * Math.PI, x = -Math.cos(p), y = .32 * Math.sin(p), sn = Math.sin(p);
    s += (i * 100 / 24).toFixed(2) + '%{transform:translate(calc(var(--r)*' + (x * ca - y * sa).toFixed(3) + '),calc(var(--r)*' + (x * sa + y * ca).toFixed(3) + ')) scale(' + (.8 + .24 * sn).toFixed(2) + ');z-index:' + (sn > 0 ? 5 : 2) + '}';
  }
  return s + '}';
}
/* 晉級專屬動畫（美術監督版 11/29，以原版「光芒＋徽章彈出＋文字」為基底）：全螢幕播一次，點一下關閉。
   六階共用同一套結構，越高階多一層：0 星塵 光芒＋光暈；1 流光 ＋光環一圈；2 熠星 ＋星芒閃爍；
   3 曜日 ＋第二層細光芒；4 星河 ＋兩圈光環、緩升星點；5 星律 ＋先聚光再登場、金色環軌、金色字；
   11/29 加強星律：神聖光柱降臨、金色星點向中心聚集、登場瞬間橫向星芒、金色光冕環、緩升星點 16 顆。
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
    ';--bd:' + bd + 's;--pd:' + pd + 's;--td:' + td.toFixed(2) + 's;--hd:' + (tier === 5 ? 0 : bd) + 's;--fd:' + rd.toFixed(2) + 's' +
    ';--hp:' + [.5, .6, .65, .8, .85, .95][tier] + ';--ho:' + [.3, .35, .4, .5, .55, .6][tier]);
  o.appendChild(rkMk('div', 'rays'));
  if (tier >= 3) o.appendChild(rkMk('div', 'rays r2'));
  if (tier === 5) o.appendChild(rkMk('div', 'pillar')); /* 星律：神聖光柱由上往下降臨 */
  var k, sz = Math.min(300, Math.round(window.innerWidth * .7));
  if (tier >= 4) for (k = 0; k < (tier === 5 ? 16 : 8); k++) o.appendChild(rkMk('div', 'mote', 'left:' + (6 + (k * 37) % 88) + '%;animation-delay:' + (1 + k * .55).toFixed(2) + 's;animation-duration:' + (6 + (k % 4)) + 's'));
  var st = rkMk('div', 'stage', 'width:' + sz + 'px;height:' + sz + 'px');
  st.appendChild(rkMk('div', 'halo'));
  if (tier === 5) { st.appendChild(rkMk('div', 'crown')); st.appendChild(rkMk('div', 'orbit')); /* 金色光冕＋環軌 */
    for (k = 0; k < 14; k++) { var ca = k / 14 * 6.283; st.appendChild(rkMk('div', 'conv', '--dx:' + Math.round(Math.cos(ca) * sz * (.8 + (k % 3) * .15)) + 'px;--dy:' + Math.round(Math.sin(ca) * sz * (.8 + (k % 3) * .15)) + 'px;animation-delay:' + ((k % 4) * .04).toFixed(2) + 's')); } } /* 金色星點先往中心聚集 */
  for (k = 0; k < [0, 1, 1, 1, 2, 2][tier]; k++) st.appendChild(rkMk('div', 'ring', '--rd:' + (rd + k * .35).toFixed(2) + 's'));
  st.appendChild(rkBadge(tier, sz, { full: true }));
  if (tier === 5) st.appendChild(rkMk('div', 'flare')); /* 登場瞬間一道橫向星芒 */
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
