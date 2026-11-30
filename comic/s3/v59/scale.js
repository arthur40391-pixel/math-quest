/* 美術監督定稿比例（以 hero_idle 顯示 170px 為基準，對齊頭的大小）。載入後依檔名改高度，並保持人物水平中心不變。 */
var SCALE={hero_idle:170,idle_blink:170,slash_windup:170,slash_follow:128,combo_back:142,guard:162,brace:146,hero_hurt:168,ult_sheathe:172,power_up:174,jump_air:145,land_slash:94,kneel:116,rise:128,cheer_crouch:114,cheer_jump:172,cheer_pose:184,rank_look:162,rank_reach:176,rank_hold:168,ult_crouch:122,ult_s1:110,ult_s2:166,ult_s3:168,ult_s4:166,hero_attack:164};
function applyScale(){
  document.querySelectorAll('img').forEach(function(im){
    var n=im.getAttribute('src').split('/').pop().replace('.webp','');
    var m=n.match(/^(idle|look|hold)_[0-9]$/),key=m?{idle:'hero_idle',look:'rank_look',hold:'rank_hold'}[m[1]]:n;
    if(!(key in SCALE)||!im.naturalHeight)return;
    var cs=getComputedStyle(im),h0=parseFloat(cs.height),w0=h0*im.naturalWidth/im.naturalHeight,h1=SCALE[key],w1=h1*im.naturalWidth/im.naturalHeight;
    im.style.height=h1+'px';im.style.left=(parseFloat(cs.left)+(w0-w1)/2)+'px';
  });
}
window.addEventListener('load',applyScale);
