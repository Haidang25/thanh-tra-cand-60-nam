// Dùng chung cho mọi trang: nút "Thêm" trên thanh điều hướng điện thoại.
{const n=document.querySelector('nav'),b=n.querySelector('.them'),mo=v=>{n.classList.toggle('mo',v);b.setAttribute('aria-expanded',v)};
b.onclick=e=>{e.stopPropagation();mo(!n.classList.contains('mo'))};
addEventListener('click',()=>mo(false));addEventListener('keydown',e=>{if(e.key=='Escape')mo(false)})}
