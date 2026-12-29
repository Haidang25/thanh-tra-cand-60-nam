// Dùng chung cho mọi trang: nút "Thêm" trên thanh điều hướng điện thoại.
{const n=document.querySelector('nav'),b=n.querySelector('.them'),mo=v=>{n.classList.toggle('mo',v);b.setAttribute('aria-expanded',v)};
b.onclick=e=>{e.stopPropagation();mo(!n.classList.contains('mo'))};
addEventListener('click',()=>mo(false));addEventListener('keydown',e=>{if(e.key=='Escape')mo(false)})}
// Nhạc: trình phát YouTube nhỏ, chỉ phát khi người xem bấm; chuyển trang thì phát tiếp từ chỗ đang nghe.
{const D=(window.CAU_HINH||{}).nhac||[],B=document.getElementById('nhac'),K='nhac';let o,x=null;
const luu=v=>{try{v?sessionStorage.setItem(K,JSON.stringify(v)):sessionStorage.removeItem(K)}catch{}};
const phat=(i,s=0)=>{x={i,luc:Date.now()-s*1000};luu(x);if(!o){o=document.createElement('div');o.id='onhac';o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.dataset.i?phat(+b.dataset.i):tat()});document.body.append(o)}
 o.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${D[i].ma}?autoplay=1&loop=1&playlist=${D[i].ma}&playsinline=1&rel=0&start=${s|0}" title="${D[i].ten}" allow="autoplay; encrypted-media"></iframe><div class="bai0">${D.map((n,k)=>`<button type="button" data-i="${k}"${k==i?' aria-current="true"':''}><b>${n.ten}</b>${n.tg}</button>`).join('')}</div><button type="button" class="tat">Tắt nhạc</button>`;
 B.classList.add('on');B.title='Tắt nhạc';B.setAttribute('aria-label','Tắt nhạc')};
const tat=()=>{o?.remove();o=x=null;luu();B.classList.remove('on');B.title='Bật nhạc';B.setAttribute('aria-label','Bật nhạc')};
if(!D.length)B.hidden=true;B.onclick=()=>x?tat():phat(0);
try{const v=JSON.parse(sessionStorage.getItem(K));if(v&&D[v.i])phat(v.i,(Date.now()-v.luc)/1000%190)}catch{}}
