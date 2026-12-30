// Dùng chung cho mọi trang: nút "Thêm" trên thanh điều hướng điện thoại.
{const n=document.querySelector('nav'),b=n.querySelector('.them'),mo=v=>{n.classList.toggle('mo',v);b.setAttribute('aria-expanded',v)};
b.onclick=e=>{e.stopPropagation();mo(!n.classList.contains('mo'))};
addEventListener('click',()=>mo(false));addEventListener('keydown',e=>{if(e.key=='Escape')mo(false)})}
// Nhạc nền: tự phát khi vào web. Trình duyệt chặn tiếng trước lần chạm đầu tiên thì nhạc bắt đầu ngay ở lần chạm đó.
// Sang trang khác thì phát tiếp từ chỗ đang nghe; đã tắt thì giữ tắt đến hết lượt truy cập.
{const F=(window.CAU_HINH||{}).nhacNen,B=document.getElementById('nhac'),doc=k=>{try{return sessionStorage.getItem(k)}catch{}},ghi=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
if(!F)B.hidden=true;else{let bat=doc('nhacTat')!='1',nghi=false;const a=new Audio(F);a.loop=true;a.volume=.45;a.preload=bat?'auto':'none';const t0=+doc('nhacLuc')||0;if(t0)a.addEventListener('loadedmetadata',()=>{if(t0<a.duration)a.currentTime=t0},{once:true});
const hien=()=>{B.classList.toggle('on',bat);const t=bat?'Tắt nhạc':'Bật nhạc';B.title=t;B.setAttribute('aria-label',t);B.setAttribute('aria-pressed',bat)};
const EV=['pointerdown','pointerup','touchend','click','keydown'],cham=e=>{if(!e.target.closest?.('#nhac'))phat()},phat=()=>{if(!bat||nghi||document.hidden)return;a.play().then(()=>{EV.forEach(x=>removeEventListener(x,cham,true));if(!bat||nghi||document.hidden)a.pause()},()=>{})};
EV.forEach(x=>addEventListener(x,cham,true));
B.onclick=()=>{bat=!bat;nghi=false;ghi('nhacTat',bat?'0':'1');hien();bat?phat():a.pause()};
addEventListener('pagehide',()=>ghi('nhacLuc',a.currentTime));document.addEventListener('visibilitychange',()=>{ghi('nhacLuc',a.currentTime);document.hidden?a.pause():phat()});
// Mở video thì nhạc nhường tiếng
addEventListener('click',e=>{if(e.target.closest?.('.yt')){nghi=true;a.pause()}});addEventListener('play',e=>{if(e.target.tagName=='VIDEO'){nghi=true;a.pause()}},true);
window.nhacNen=a;hien();phat()}}
