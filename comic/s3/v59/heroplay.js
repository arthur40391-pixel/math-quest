/* App 內嵌播放器（v59）。網址加 ?app=1 才啟用，直接開檔仍照原樣循環播放。
   - ?app=1：隱藏標題、去邊框、舞台縮放成視窗寬，停在第 0 格等指令。
   - ?m=NN：把 m01 怪獸換成 mNN（寬的怪獸自動縮到框內、右側對齊）。
   - ?loop=1：載入後直接循環（待機用）。
   - 協定 v1（另需 &t=一次性代碼&o=父頁origin）：父頁送 {v:1,cmd:'play',t} 從頭播一次，播完停在最後一格並回傳 {v:1,ev:'end',id,t}；{v:1,cmd:'stop',t} 回到第 0 格。
   ES5，不用反引號。 */
(function(){
  var Q={},qs=location.search.replace(/^\?/,'').split('&');
  qs.forEach(function(p){var a=p.split('=');if(a[0])Q[a[0]]=decodeURIComponent(a[1]||'');});
  var ID=(location.pathname.match(/(a[1-9])\.html/)||[])[1]||'';
  /* 每段總長（毫秒），必須和各 aN.html 的 stage(id,D) 或 CSS 動畫秒數一致；用來分辨主動畫（呼吸等循環的週期都不同） */
  var DUR={a1:8400,a2:1900,a3:2300,a4:1800,a5:2800,a6:3000,a7:4000,a8:3600,a9:3200};
  var D=DUR[ID]||2000,mk=/^(0[2-9]|1[0-3])$/.test(Q.m||'')?Q.m:'';
  var st=document.querySelector('.st'),timer=null;
  /* 換怪獸：以「圖裡實際有畫的範圍」對齊。
     1. 畫面右緣對齊原本 m01 的右緣（a5 星律站著不動，統一靠右到 346，離勇者遠一點），腳底貼地（扣掉圖檔下方透明留白）。
     2. 畫面高度＝m01 高度；太寬（往左超過 60px）就縮，但最多縮到 92%（Boss 不可比星律小）。
     3. TUNE 是個別微調：dx 往右移幾 px（負數往左）、h 高度倍率。 */
  var PAD={}; /* 12/1 起怪獸圖已裁掉透明留白、統一放大到 256，不用再補正；之後換圖若有留白再填：'NN':'左,上,右,下|…'（順序 idle|hurt|attack|dark|tamed） */
  /* 個別微調：flip＝這些姿勢左右翻面（原圖朝右的；圖上有字或符號的不翻，要重畫） */
  var TUNE={'09':{flip:'attack'}};
  var POSES=['idle','hurt','attack','dark','tamed'];
  if(mk)Array.prototype.forEach.call(document.querySelectorAll('img'),function(im){
    var s=im.getAttribute('src')||'';if(s.indexOf('/m01_')<0)return;
    var h0=parseFloat(im.style.height)||184,l0=parseFloat(im.style.left)||200;
    var R01={idle:178,hurt:188,attack:243,dark:176,tamed:176},ps=(s.match(/m01_([a-z]+)\./)||[])[1];
    var pd=((PAD[mk]||'').split('|')[POSES.indexOf(ps)]||'0,0,0,0').split(',').map(Number),tn=TUNE[mk]||{};
    var flip=(' '+(tn.flip||'')+' ').indexOf(' '+ps+' ')>=0,box=im;
    if(flip){ /* 動畫移到外框 div，圖本身只做鏡像，位移方向不會跟著反過來 */
      box=document.createElement('div');
      box.style.cssText='position:absolute;bottom:14px;opacity:'+(im.style.opacity||'0')+';z-index:'+(im.style.zIndex||'auto')+
        ';transform-origin:'+(im.style.transformOrigin||'50% 50%')+';animation:'+im.style.animation;
      im.parentNode.insertBefore(box,im);box.appendChild(im);
      im.style.cssText='position:absolute;left:0;bottom:0;width:100%;height:100%;opacity:1;transform:scaleX(-1)';
      pd=[pd[2],pd[1],pd[0],pd[3]];
    }
    function fit(){
      var W=im.naturalWidth,H=im.naturalHeight,cw=W-pd[0]-pd[2],ch=H-pd[1]-pd[3];
      var right=Math.max(l0+h0*(R01[ps]||178)/256,ID==='a5'?346:0)+(tn.dx||0),maxW=right-l0+60,k=h0*(tn.h||1)/ch;
      if(cw*k>maxW)k=Math.max(maxW/cw,h0*0.92/ch);
      box.style.height=(H*k).toFixed(1)+'px';box.style.width=(W*k).toFixed(1)+'px';
      box.style.left=(right-(W-pd[2])*k).toFixed(1)+'px';
      box.style.bottom=(14-pd[3]*k).toFixed(1)+'px';
    }
    im.addEventListener('load',fit);im.src=s.replace('/m01_','/m'+mk+'_');
  });
  if(Q.app!=='1')return;
  var css=document.createElement('style');
  css.textContent='html,body{background:transparent!important;margin:0;overflow:hidden}.lb{display:none!important}.st{margin:0!important;border-radius:0!important;transform-origin:0 0}';
  document.head.appendChild(css);
  /* 縮放：整個 200 高的舞台都放進來、上方再留 8px（12/1 老師：怪獸頭不可被切），寬度不夠時兩側延伸；視窗比舞台寬時，把舞台和全幅特效（紅光、白閃）往兩側延伸，不留邊條 */
  var IN0=st&&st.querySelector('.in'),FULL=null;
  /* ?crop=x,y,w,h（舞台座標）：只放大這一塊填滿視窗（v60 登入頁、首頁頭像用）；?bg=0：舞台底色透明 */
  var CROP=(Q.crop||'').split(',').map(Number);if(CROP.length!==4||CROP.some(function(n){return isNaN(n);})||!(CROP[2]>0&&CROP[3]>0))CROP=null;
  if(Q.bg==='0'){var cb=document.createElement('style');cb.textContent='.st{background:transparent!important;box-shadow:none!important}.cape{display:none!important}';document.head.appendChild(cb);}
  function fitStage(){
    if(!st)return;var w=window.innerWidth,h=window.innerHeight;if(!w||!h)return;
    if(CROP){var kc=Math.max(w/CROP[2],h/CROP[3]);st.style.position='absolute';st.style.left=((w-CROP[2]*kc)/2-CROP[0]*kc).toFixed(1)+'px';st.style.top=((h-CROP[3]*kc)/2-CROP[1]*kc).toFixed(1)+'px';st.style.transform='scale('+kc+')';return;}
    var k=Math.min(w/360,h/208),W2=Math.max(360,w/k),off=(W2-360)/2;
    if(IN0){
      if(!FULL){FULL=[];Array.prototype.forEach.call(IN0.children,function(c){if(c.style.inset==='0px'||/inset:\s*0/.test(c.getAttribute('style')||''))FULL.push(c);});}
      st.style.width=W2.toFixed(1)+'px';IN0.style.left=off.toFixed(1)+'px';IN0.style.right='auto';IN0.style.width='360px';
      FULL.forEach(function(c){c.style.left=(-off).toFixed(1)+'px';c.style.right=(-off).toFixed(1)+'px';
        if(/at\s+-?[0-9.]+px/.test(c.style.backgroundImage||''))c.style.backgroundPosition=off.toFixed(1)+'px 0'; /* 白閃中心以舞台座標算，跟著平移 */
      });
      st.style.left='0px';
    }else st.style.left=((w-360*k)/2).toFixed(1)+'px';
    st.style.position='absolute';st.style.top=(h-200*k).toFixed(1)+'px';st.style.transform='scale('+k+')';}
  fitStage();window.addEventListener('resize',fitStage);
  function anims(){return document.getAnimations?document.getAnimations():[];}
  function main(a){var t=a.effect&&a.effect.getTiming?a.effect.getTiming():{};return Math.abs((+t.duration||0)-D)<5;}
  function seek(ms,run){anims().forEach(function(a){if(!main(a)){a.play();return;}a.currentTime=ms;if(run)a.play();else a.pause();});}
  /* 協定 v1：只回給開這頁的 App，帶回一次性代碼 t、指定父頁 origin；origin 或代碼不合就整個停用（App 收不到 ready，自動改走原本動畫） */
  var TO=/^https?:\/\/[a-z0-9.-]+(:[0-9]+)?$/i.test(Q.o||'')?Q.o:'',OK=!!(TO&&Q.t&&parent!==window);
  function post(o){if(!OK)return;o.v=1;o.t=Q.t;try{parent.postMessage(o,TO);}catch(e){}}
  function play(){
    fitStage();clearTimeout(timer);seek(0,true);
    if(Q.loop==='1')return;
    timer=setTimeout(function(){seek(D-20,false);post({ev:'end',id:ID});},D-20);
  }
  window.addEventListener('message',function(e){
    var d=e.data;if(!OK||e.origin!==TO||e.source!==parent||!d||typeof d!=='object'||d.v!==1||d.t!==Q.t||(d.cmd!=='play'&&d.cmd!=='stop'))return;
    if(d.cmd==='play')play();else if(d.cmd==='stop'){clearTimeout(timer);seek(0,false);}
  });
  function ready(){if(Q.loop==='1')play();else seek(0,false);post({ev:'ready',id:ID});}
  if(document.readyState==='complete')ready();else window.addEventListener('load',ready);
})();
