/* App 內嵌播放器（v59）。網址加 ?app=1 才啟用，直接開檔仍照原樣循環播放。
   - ?app=1：隱藏標題、去邊框、舞台縮放成視窗寬，停在第 0 格等指令。
   - ?m=NN：把 m01 怪獸換成 mNN（寬的怪獸自動縮到框內、右側對齊）。
   - ?loop=1：載入後直接循環（待機用）。
   - 父頁 postMessage({cmd:'play'}) 從頭播一次，播完停在最後一格並回傳 {ev:'end',id:...}；{cmd:'stop'} 回到第 0 格。
   ES5，不用反引號。 */
(function(){
  var Q={},qs=location.search.replace(/^\?/,'').split('&');
  qs.forEach(function(p){var a=p.split('=');if(a[0])Q[a[0]]=decodeURIComponent(a[1]||'');});
  var ID=(location.pathname.match(/(a[1-9])\.html/)||[])[1]||'';
  var DUR={a1:8400,a2:1900,a3:2300,a4:1800,a5:2800,a6:3000,a7:4000,a8:3600,a9:3200};
  var D=DUR[ID]||2000,mk=/^(0[2-9]|1[0-3])$/.test(Q.m||'')?Q.m:'';
  var st=document.querySelector('.st'),timer=null;
  /* 換怪獸：保留右緣位置，太寬就縮高度，避免出框或壓到勇者 */
  if(mk)Array.prototype.forEach.call(document.querySelectorAll('img'),function(im){
    var s=im.getAttribute('src')||'';if(s.indexOf('/m01_')<0)return;
    var h0=parseFloat(im.style.height)||184,l0=parseFloat(im.style.left)||200;
    var R01={idle:178,hurt:188,attack:243,dark:176,tamed:176},ps=(s.match(/m01_([a-z]+)\./)||[])[1];
    function fit(){ /* 右緣對齊原本 m01 的右緣；最多往左多佔 60px，再寬就縮高度 */
      var right=l0+h0*(R01[ps]||178)/256,maxW=right-l0+60,h=h0,w=h*im.naturalWidth/im.naturalHeight;
      if(w>maxW){h=h0*maxW/w;w=maxW;}
      im.style.height=h.toFixed(1)+'px';im.style.left=(right-w).toFixed(1)+'px';
    }
    im.addEventListener('load',fit);im.src=s.replace('/m01_','/m'+mk+'_');
  });
  if(Q.app!=='1')return;
  var css=document.createElement('style');
  css.textContent='html,body{background:transparent!important;margin:0;overflow:hidden}.lb{display:none!important}.st{margin:0!important;border-radius:0!important;transform-origin:0 0}';
  document.head.appendChild(css);
  function fitStage(){ /* 等比縮放塞進視窗：寬或高先滿，置中、貼底（地面不被切掉） */
    if(!st)return;var w=window.innerWidth,h=window.innerHeight,k=Math.min(w/360,h/200);
    st.style.position='absolute';st.style.left=((w-360*k)/2).toFixed(1)+'px';st.style.top=(h-200*k).toFixed(1)+'px';st.style.transform='scale('+k+')';}
  fitStage();window.addEventListener('resize',fitStage);
  function anims(){return document.getAnimations?document.getAnimations():[];}
  function main(a){var t=a.effect&&a.effect.getTiming?a.effect.getTiming():{};return Math.abs((+t.duration||0)-D)<5;}
  function seek(ms,run){anims().forEach(function(a){if(!main(a)){a.play();return;}a.currentTime=ms;if(run)a.play();else a.pause();});}
  function post(o){try{parent.postMessage(o,'*');}catch(e){}}
  function play(){
    clearTimeout(timer);seek(0,true);
    if(Q.loop==='1')return;
    timer=setTimeout(function(){seek(D-20,false);post({ev:'end',id:ID});},D-20);
  }
  window.addEventListener('message',function(e){
    var d=e.data||{};if(d.cmd==='play')play();else if(d.cmd==='stop'){clearTimeout(timer);seek(0,false);}
  });
  function ready(){if(Q.loop==='1')play();else seek(0,false);post({ev:'ready',id:ID});}
  if(document.readyState==='complete')ready();else window.addEventListener('load',ready);
})();
