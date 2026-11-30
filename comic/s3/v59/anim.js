/* 勇者動畫共用工具（v59 二版）。ES5、不用反引號，之後可直接搬進 App。
   - 姿勢圖高度依 SCALE（以頭的大小對齊 hero_idle 170px），水平依 FOOT（腳底中心在圖寬的比例）放在同一個 x，
     同一段只定一個 x，位移一律用 translateX 動畫。
   - 時間一律寫毫秒，K(name,[[ms,'css'],...]) 自動換成百分比。
   - 換圖用 vis(t0,t1)：steps(1,end)，不會淡入淡出疊影。最後一格留到 100%，結尾不會空白。
   - 震動加在舞台內層 .in，不動到外框。 */
var SCALE={hero_idle:170,idle_blink:170,slash_windup:170,slash_follow:128,combo_back:142,guard:162,brace:146,hero_hurt:168,ult_sheathe:172,power_up:174,jump_air:145,land_slash:94,kneel:116,rise:128,cheer_crouch:114,cheer_jump:172,cheer_pose:184,rank_look:162,rank_reach:176,rank_hold:168,
  ult_crouch:122,ult_s1:110,ult_s2:166,ult_s3:168,ult_s4:166,hero_attack:164,slash_smear:138,combo_finish:180,stand_up:124,rise_low:132,rise_slash:168};
var FOOT={hero_idle:.567,idle_blink:.578,slash_windup:.538,slash_follow:.474,combo_back:.414,guard:.482,brace:.525,hero_hurt:.447,ult_sheathe:.661,power_up:.609,jump_air:.335,land_slash:.512,kneel:0.514,rise:.509,cheer_crouch:.571,cheer_jump:.318,cheer_pose:.375,rank_look:0.575,rank_reach:.411,rank_hold:0.54,
  ult_crouch:.554,ult_s1:.407,ult_s2:.599,ult_s3:.672,ult_s4:.644,hero_attack:.41,slash_smear:0.284,combo_finish:0.522,stand_up:0.511,rise_low:.518,rise_slash:.32};
function stage(id,D){
  var W=document.getElementById(id),css='',P=id+'_',n=0;
  var IN=document.createElement('div');IN.className='in';IN.style.cssText='position:absolute;inset:0';W.appendChild(IN);
  function pc(ms){return Math.max(0,Math.min(100,ms/D*100)).toFixed(3)+'%';}
  function K(name,list,tf){ /* list：[[ms,'css'],...]，回傳 animation 字串 */
    var b='';list.forEach(function(x){b+=(typeof x[0]==='number'?pc(x[0]):x[0])+'{'+x[1]+'}';});
    css+='@keyframes '+P+name+'{'+b+'}';return P+name+' '+(D/1000)+'s '+(tf||'linear')+' infinite';}
  function vis(t0,t1){ /* t0～t1 毫秒可見；t1 省略＝留到結尾 */
    var l=[];if(t0>0)l.push([0,'opacity:0']);l.push([t0,'opacity:1']);if(t1!=null&&t1<D)l.push([t1,'opacity:0']);
    return K('v'+(n++),l,'steps(1,end)');}
  function add(tag,st,par){var e=document.createElement(tag);if(tag==='i')e.className='i';e.style.cssText=st;(par||IN).appendChild(e);return e;}
  function img(src,st){var e=add('img',st);e.src=src;return e;}
  function div(st){return add('i',st);}
  function key(src){var k=src.split('/').pop().replace('.webp','');var m=k.match(/^(idle|look|hold)_[0-9]/);return m?{idle:'hero_idle',look:'rank_look',hold:'rank_hold'}[m[1]]:k;}
  function pose(src,x,anim,extra){ /* 腳底中心放在 x */
    var k=key(src),h=SCALE[k]||170,e=img(src,'height:'+h+'px;transform-origin:'+((FOOT[k]||.5)*100)+'% 100%;animation:'+anim+';'+(extra||''));
    function pl(){e.style.left=(x-e.naturalWidth*h/e.naturalHeight*(FOOT[k]||.5)).toFixed(1)+'px';}
    if(e.complete&&e.naturalWidth)pl();else e.addEventListener('load',pl);return e;}
  function breathe(src,x,t0,t1,per){ /* 終姿上半身呼吸：下層原圖不動，上層只露上半身、輕微上提（per＝週期秒，喘氣用較短） */
    var a=vis(t0,t1);pose(src,x,a);
    return pose(src,x,a+','+P+'brh '+(per||2.2)+'s ease-in-out infinite','clip-path:inset(0 0 48% 0);z-index:1');}
  function flash(ms,peak,cx,cy,len){ /* 放射狀白閃（screen），不會讓畫面變灰 */
    var d=div('inset:0;z-index:7;mix-blend-mode:screen;background:radial-gradient(circle at '+cx+'px '+cy+'px,#fff,rgba(255,240,200,.6) 30%,transparent 70%);opacity:0');
    d.style.animation=K('fl'+(n++),[[0,'opacity:0'],[ms-1,'opacity:0'],[ms,'opacity:'+peak],[ms+(len||100),'opacity:0'],[100+'%','opacity:0']]);return d;}
  function shake(list){IN.style.animation=K('sh',list);} /* list：[[ms,'transform:..'],...] */
  function burst(cnt,x,y,t0,t1,r0,r1,st){ /* 由 (x,y) 向外散開的粒子 */
    for(var i=0;i<cnt;i++){var a=Math.random()*Math.PI*2,r=r0+Math.random()*(r1-r0);
      var d=div('left:'+x+'px;top:'+y+'px;opacity:0;z-index:6;'+st);
      d.style.animation=K('bu'+(n++),[[0,'opacity:0;transform:translate(0,0) scale(.5)'],[t0-1,'opacity:0;transform:translate(0,0) scale(.5)'],[t0,'opacity:1;transform:translate(0,0) scale(1)'],[t1,'opacity:0;transform:translate('+(Math.cos(a)*r).toFixed(0)+'px,'+(Math.sin(a)*r).toFixed(0)+'px) scale(.6) rotate('+(Math.random()*360).toFixed(0)+'deg)'],['100%','opacity:0']],'ease-out');}}
  function dust(cnt,x,t0,dir){ /* 腳邊塵土 */
    for(var i=0;i<cnt;i++){var dx=(dir||(Math.random()<.5?-1:1))*(10+Math.random()*30),s=6+Math.random()*6;
      var d=div('left:'+x+'px;bottom:12px;width:'+s+'px;height:'+s+'px;border-radius:50%;background:rgba(196,181,253,.5);filter:blur(1.5px);opacity:0;z-index:3');
      d.style.animation=K('du'+(n++),[[0,'opacity:0'],[t0-1,'opacity:0;transform:translate(0,0) scale(.5)'],[t0,'opacity:.9;transform:translate(0,0) scale(.5)'],[t0+400,'opacity:0;transform:translate('+dx.toFixed(0)+'px,'+(-6-Math.random()*14).toFixed(0)+'px) scale(1.5)'],['100%','opacity:0']],'ease-out');}}
  function text(s,st,t0,t1,from){var d=div('z-index:8;font-weight:900;color:#fde68a;text-shadow:0 0 8px #a855f7,0 2px 0 #4c1d95;opacity:0;white-space:nowrap;'+st);d.innerHTML=s;
    d.style.animation=K('tx'+(n++),[[0,'opacity:0;transform:'+(from||'scale(1.8)')],[t0,'opacity:0;transform:'+(from||'scale(1.8)')],[t0+180,'opacity:1;transform:none'],[t1||D,'opacity:1;transform:none'],['100%','opacity:'+(t1&&t1<D?0:1)]],'ease-out');return d;}
  function done(){css+='@keyframes '+P+'brh{0%,100%{transform:translateY(0) scaleX(1)}50%{transform:translateY(-1.5px) scaleX(1.006)}}';
    var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);}
  return {W:W,IN:IN,D:D,K:K,vis:vis,img:img,div:div,pose:pose,breathe:breathe,flash:flash,shake:shake,burst:burst,dust:dust,text:text,done:done};
}
