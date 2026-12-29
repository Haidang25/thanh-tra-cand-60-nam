// Hoạt cảnh cho hai phần giới thiệu. Khi cau-hinh.js có video, video sẽ thay phần trình chiếu.
const TV=[['son','Trần Anh Sơn'],['danh','Lê Đỗ Bá Danh'],['long','Phạm Hải Long'],['dang','Nguyễn Hải Đăng'],['khang','Hồ Lê Quốc Khang']];
const nen='<i class="trong"></i>';
const anh=(f,to,t,c)=>`<img class="ken" src="img/f${f}.webp" alt=""><div class="chu${to.length>6?' vua':''}"><b>${to}</b><strong>${t}</strong><small>${c}</small></div>`;
const chu=(to,t,c)=>`${nen}<div class="chu giua"><b>${to}</b><strong>${t}</strong><small>${c}</small></div>`;
const CANH_LL=[
 `${nen}<div class="chu giua"><img class="n6" src="img/60.webp" alt="60 năm"><strong>Lực lượng Thanh tra Công an nhân dân</strong><small>28/5/1967 – 28/5/2027</small></div>`,
 chu('1948','Mốc tiền thân','Nghị định số 463/NĐ-NV đặt chức danh Thanh tra Công an ở Nha Công an Trung ương'),
 chu('28/5/1967','Thành lập Ban Thanh tra Bộ Công an','Bộ trưởng Trần Quốc Hoàn ký Quyết định số 295'),
 anh(270,'2022','Huân chương<br>Bảo vệ Tổ quốc hạng Nhì','Lễ kỷ niệm 55 năm Ngày truyền thống, 27/5/2022'),
 anh(1516,'2025','Anh hùng<br>Lực lượng vũ trang nhân dân','Lễ mừng công của Thanh tra Bộ Công an, 29/12/2025'),
 anh(2150,'Phục vụ Nhân dân','Tiếp công dân,<br>bảo vệ quyền hợp pháp','Buổi tiếp công dân định kỳ của Bộ Công an, 17/8/2026'),
 `${nen}<div class="chu giua"><img class="kh2" src="img/khien.webp" alt="Phù hiệu Thanh tra Bộ Công an"><strong>Giữ gương sáng, vững niềm tin</strong><small>Bản lĩnh – Liêm chính – Kỷ cương – Vì Nhân dân phục vụ</small></div>`];
const CANH_TG=[
 `${nen}<div class="quat">${TV.map(([f],i)=>`<img style="--i:${i-2}" src="img/tg-${f}.webp" alt="">`).join('')}</div><div class="chu giua duoi"><strong>Nhóm tác giả Thanh Liêm</strong><small>Học viện Kỹ thuật và Công nghệ an ninh</small></div>`,
 ...TV.map(([f,n])=>`${nen}<div class="nguoi"><div class="kg"><img src="img/tg-${f}.webp" alt="Chân dung ${n}"></div><div class="chu"><strong>${n}</strong><small>Học viên lớp B2VB2K4</small><small>Thành viên nhóm Thanh Liêm</small></div></div>`),
 `${nen}<div class="chu giua tu"><b>Trung thực</b><b>Ngay thẳng</b><b>Có trách nhiệm</b><small>Phục vụ Tổ quốc, phục vụ Nhân dân</small></div>`];
const it=matchMedia('(prefers-reduced-motion:reduce)');
function san(el,canh,ms,khi){
 if(!el||!el.classList.contains('san'))return null;
 el.innerHTML=`<div class="hat">${'<i></i>'.repeat(12)}</div><div class="man">${canh.map(c=>`<div class="canh">${c}</div>`).join('')}</div><div class="dk"><button type="button" class="dung"></button>${canh.map((_,i)=>`<button type="button" class="vach" aria-label="Cảnh ${i+1} trên ${canh.length}"><i></i></button>`).join('')}</div>`;
 el.style.setProperty('--ms',ms+'ms');
 const C=[...el.querySelectorAll('.canh')],V=[...el.querySelectorAll('.vach')],D=el.querySelector('.dung');
 let n=0,chay=!it.matches,thay=false,hen,con=ms,luc=0;
 const den=()=>{clearTimeout(hen);const ok=chay&&thay&&!document.hidden;el.classList.toggle('nghi',!ok);
  if(ok){luc=performance.now();hen=setTimeout(()=>toi(n+1),con)}};
 const giu=()=>{if(luc){con=Math.max(300,con-(performance.now()-luc));luc=0}};
 const toi=i=>{n=(i+C.length)%C.length;con=ms;luc=0;
  C.forEach((c,k)=>{c.classList.toggle('on',k==n);c.inert=k!=n});
  V.forEach((v,k)=>{v.classList.remove('on');v.classList.toggle('qua',k<n);k==n&&v.setAttribute('aria-current','true')||v.removeAttribute('aria-current')});void V[n].offsetWidth;V[n].classList.add('on');khi&&khi(n);den()};
 const nut=()=>{D.setAttribute('aria-label',chay?'Tạm dừng trình chiếu':'Phát trình chiếu');D.classList.toggle('phat',!chay)};
 D.onclick=()=>{giu();chay=!chay;nut();den()};V.forEach((v,i)=>v.onclick=()=>toi(i));
 let x0=null;el.addEventListener('pointerdown',e=>x0=e.clientX);el.addEventListener('pointerup',e=>{const d=e.clientX-x0;if(x0!=null&&Math.abs(d)>45)toi(n+(d<0?1:-1));x0=null});
 new IntersectionObserver(e=>{giu();thay=e.at(-1).isIntersecting;den()},{threshold:.25}).observe(el);
 document.addEventListener('visibilitychange',()=>{giu();den()});
 nut();toi(0);return toi}
function hien(el){ // chạy hiệu ứng một lần khi phần tử vào khung nhìn
 if(!el||it.matches)return;el.classList.add('doi');
 const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();el.classList.add('vao')}},{threshold:.15});o.observe(el)}
function hoatCanh(){
 const tg=document.getElementById('tg');
 san(document.getElementById('san-ll'),CANH_LL,5200);
 const toi=san(document.getElementById('san-tg'),CANH_TG,4200,n=>{for(const b of tg.children)b.classList.toggle('on',+b.dataset.i==n)});
 tg.onclick=e=>{const b=e.target.closest('button');if(!b||!toi)return;toi(+b.dataset.i);document.getElementById('san-tg').scrollIntoView({block:'center',behavior:it.matches?'auto':'smooth'})};
 [...tg.children,...document.querySelectorAll('#moc a,#hc>div')].forEach(e=>e.style.setProperty('--i',[...e.parentNode.children].indexOf(e)));
 hien(tg);hien(document.getElementById('hc'));
 hien(document.getElementById('moc'));
 document.querySelectorAll('.rong .loi').forEach(e=>hien(e))}
