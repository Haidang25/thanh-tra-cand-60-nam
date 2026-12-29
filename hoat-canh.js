// Hoạt cảnh cho hai phần giới thiệu. Khi cau-hinh.js có video, video sẽ thay phần trình chiếu.
const TV=[
 ['dang','Nguyễn Hải Đăng','Tổng hợp nội dung và điều phối nhóm','Nguyễn Hải Đăng – học viên lớp Kỹ thuật Công an nhân dân B2VB2K4, là người có tư duy logic, khả năng tiếp cận nhanh với các vấn đề kỹ thuật và công nghệ. Trong quá trình học tập, đồng chí luôn thể hiện sự chủ động trong nghiên cứu, tích cực tham gia các hoạt động học thuật, đặc biệt là các nội dung liên quan đến an ninh mạng và phân tích dữ liệu. Với tinh thần trách nhiệm cao, đồng chí Đăng thường đảm nhận vai trò tổng hợp nội dung, xây dựng cấu trúc bài viết và điều phối công việc chung của nhóm. Sự cẩn trọng, tỉ mỉ trong nghiên cứu giúp đồng chí đóng góp quan trọng vào việc bảo đảm tính chính xác và khoa học của bài dự thi.'],
 ['danh','Lê Đỗ Bá Danh','Phân tích và nghiên cứu tài liệu','Lê Đỗ Bá Danh – học viên lớp Kỹ thuật Công an nhân dân B2VB2K4, là người có thế mạnh về tư duy phân tích và khả năng nghiên cứu tài liệu. Đồng chí Danh luôn thể hiện sự nghiêm túc trong học tập, có khả năng khai thác, tổng hợp thông tin từ nhiều nguồn khác nhau để phục vụ cho việc xây dựng nội dung bài viết. Trong quá trình thực hiện bài dự thi, đồng chí đã tích cực tham gia vào việc phân tích các vấn đề lý luận, liên hệ thực tiễn và đề xuất các giải pháp phù hợp với yêu cầu bảo vệ an ninh quốc gia trong tình hình mới. Sự sâu sắc trong cách tiếp cận vấn đề của đồng chí đã góp phần nâng cao chất lượng nội dung của bài viết.'],
 ['long','Phạm Hải Long','Biên tập và hoàn thiện bài viết','Phạm Hải Long – học viên lớp Kỹ thuật Công an nhân dân B2VB2K4, là người có thế mạnh về trình bày, diễn đạt và hệ thống hóa nội dung. Đồng chí Long luôn thể hiện sự cẩn thận, chu đáo trong từng chi tiết, từ việc chỉnh sửa câu chữ đến việc bảo đảm tính logic, mạch lạc của bài viết. Bên cạnh đó, đồng chí còn tích cực tham gia đóng góp ý kiến, hoàn thiện nội dung theo hướng dễ hiểu, dễ tiếp cận nhưng vẫn bảo đảm tính lịch sử, logic. Vai trò của đồng chí Long trong nhóm không chỉ là người biên tập mà còn là cầu nối giúp các ý tưởng của các thành viên được liên kết chặt chẽ, tạo nên một sản phẩm hoàn chỉnh.'],
 ['khang','Hồ Lê Quốc Khang','Liên hệ thực tiễn và xây dựng kiến nghị','Hồ Lê Quốc Khang – học viên lớp Kỹ thuật Công an nhân dân B2VB2K4, là người có tinh thần trách nhiệm cao, luôn chủ động trong công việc và có khả năng làm việc nhóm hiệu quả. Đồng chí Khang đặc biệt chú trọng đến việc liên hệ thực tiễn, đưa các ví dụ cụ thể, sinh động vào bài viết, qua đó giúp nội dung trở nên gần gũi và có tính thuyết phục cao hơn. Trong quá trình thực hiện bài dự thi, đồng chí đã tích cực tham gia xây dựng các phần nội dung liên quan đến giải pháp, kiến nghị, thể hiện rõ quan điểm và nhận thức về vai trò của Nhân dân trong sự nghiệp bảo vệ an ninh quốc gia. Sự năng động, sáng tạo của đồng chí đã góp phần làm phong phú thêm nội dung bài viết.'],
 ['son','Trần Anh Sơn','Kỹ thuật và ứng dụng công nghệ','Trần Anh Sơn – học viên lớp Kỹ thuật Công an nhân dân B2VB2K4, đã tích cực tham gia, phối hợp chặt chẽ với các thành viên trong nhóm. Đồng chí Sơn có thế mạnh về kỹ thuật và tư duy công nghệ, đặc biệt trong các lĩnh vực liên quan đến an ninh mạng và hệ thống thông tin. Trong quá trình thực hiện bài dự thi, đồng chí đã đóng góp nhiều ý kiến quan trọng liên quan đến việc ứng dụng công nghệ trong công tác bảo vệ an ninh quốc gia, đặc biệt là trong không gian mạng. Sự tham gia của đồng chí Sơn đã giúp nhóm có cái nhìn toàn diện hơn, kết hợp hài hòa giữa lý luận và thực tiễn, giữa truyền thống và hiện đại.']];
const tacGia=()=>TV.map(([f,n,v,g])=>`<section class="tv"><i class="ten" aria-hidden="true">${n.split(' ').at(-1)}</i><div class="ke ha"><div class="khg"><img src="img/tg-${f}.webp" alt="Chân dung ${n}"></div></div><div class="ke lo"><div><h3>${n}</h3><p class="vt">${v}</p><p class="lop">Thành viên nhóm Thanh Liêm</p><p>${g}</p></div></div></section>`).join('');
const nen='<i class="trong"></i>';
const anh=(f,to,t,c)=>`<img class="ken" src="img/f${f}.webp" alt=""><div class="chu${to.length>6?' vua':''}"><b>${to}</b><strong>${t}</strong><small>${c}</small></div>`;
const chu=(to,t,c)=>`${nen}<div class="chu giua"><b>${to}</b><strong>${t}</strong><small>${c}</small></div>`;
const CANH_LL=[
 `${nen}<div class="chu giua"><img class="n6" src="img/60.webp" alt="60 năm"><strong>Lực lượng Thanh tra Công an nhân dân</strong><small>28/5/1967 – 28/5/2027</small></div>`,
 chu('1948','Mốc tiền thân','Nghị định số 463/NĐ-NV đặt chức danh Thanh tra Công an ở Nha Công an Trung ương'),
 chu('28/5/1967','Thành lập Ban Thanh tra Bộ Công an','Bộ trưởng Trần Quốc Hoàn ký Quyết định số 295'),
 anh(270,'2022','Huân chương<br>Bảo vệ Tổ quốc hạng Nhì','Lễ kỷ niệm 55 năm Ngày truyền thống, 27/5/2022'),
 anh(1516,'2025','Anh hùng<br>Lực lượng vũ trang nhân dân','Lễ mừng công của Thanh tra Bộ Công an, 29/12/2025'),
 anh(2150,'Phục vụ Nhân dân','Tiếp công dân,<br>bảo vệ quyền hợp pháp','Buổi tiếp công dân định kỳ của Bộ Công an, 17/8/2026'),
 `${nen}<div class="chu giua"><img class="kh2" src="img/khien.webp" alt="Phù hiệu Thanh tra Bộ Công an"><strong>Giữ gương sáng, vững niềm tin</strong><small>Bản lĩnh – Liêm chính – Kỷ cương – Vì Nhân dân phục vụ</small></div>`];
const it=matchMedia('(prefers-reduced-motion:reduce)');
function san(el,canh,ms){
 if(!el||!el.classList.contains('san'))return null;
 el.innerHTML=`<div class="hat">${'<i></i>'.repeat(12)}</div><div class="man">${canh.map(c=>`<div class="canh">${c}</div>`).join('')}</div><button type="button" class="mt truoc" aria-label="Cảnh trước"></button><button type="button" class="mt sau" aria-label="Cảnh sau"></button><div class="dk"><button type="button" class="dung"></button>${canh.map((_,i)=>`<button type="button" class="vach" aria-label="Cảnh ${i+1} trên ${canh.length}"><i></i></button>`).join('')}</div>`;
 el.style.setProperty('--ms',ms+'ms');
 const C=[...el.querySelectorAll('.canh')],V=[...el.querySelectorAll('.vach')],D=el.querySelector('.dung');
 let n=0,chay=!it.matches,thay=false,hen,con=ms,luc=0;
 const den=()=>{clearTimeout(hen);const ok=chay&&thay&&!document.hidden;el.classList.toggle('nghi',!ok);
  if(ok){luc=performance.now();hen=setTimeout(()=>toi(n+1),con)}};
 const giu=()=>{if(luc){con=Math.max(300,con-(performance.now()-luc));luc=0}};
 const toi=i=>{n=(i+C.length)%C.length;con=ms;luc=0;
  C.forEach((c,k)=>{c.classList.toggle('on',k==n);c.inert=k!=n});
  V.forEach((v,k)=>{v.classList.remove('on');v.classList.toggle('qua',k<n);k==n&&v.setAttribute('aria-current','true')||v.removeAttribute('aria-current')});void V[n].offsetWidth;V[n].classList.add('on');den()};
 const nut=()=>{D.setAttribute('aria-label',chay?'Tạm dừng trình chiếu':'Phát trình chiếu');D.classList.toggle('phat',!chay)};
 el.querySelector('.truoc').onclick=()=>toi(n-1);el.querySelector('.sau').onclick=()=>toi(n+1);
 D.onclick=()=>{giu();chay=!chay;nut();den()};V.forEach((v,i)=>v.onclick=()=>toi(i));
 let x0=null;el.addEventListener('pointerdown',e=>x0=e.target.closest('button')?null:e.clientX);el.addEventListener('pointerup',e=>{const d=e.clientX-x0;if(x0!=null&&Math.abs(d)>45)toi(n+(d<0?1:-1));x0=null});
 new IntersectionObserver(e=>{giu();thay=e.at(-1).isIntersecting;den()},{threshold:.25}).observe(el);
 document.addEventListener('visibilitychange',()=>{giu();den()});
 nut();toi(0);return toi}
function hien(el){ // chạy hiệu ứng một lần khi phần tử vào khung nhìn
 if(!el||it.matches)return;el.classList.add('doi');
 const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();el.classList.add('vao')}},{threshold:.15});o.observe(el)}
function luot(tg){ // nhóm tác giả và các dấu mốc: nội dung trượt vào từ hai bên khi cuộn xuống
 if(!tg||it.matches)return;tg.classList.add('luot');
 const o=new IntersectionObserver(e=>e.forEach(x=>{
  if(x.isIntersecting)x.target.classList.add('vao');
  else if(x.boundingClientRect.top>innerHeight*.8)x.target.classList.remove('vao')}),{rootMargin:'0px 0px -14% 0px',threshold:.12});
 tg.querySelectorAll('.ke').forEach(e=>o.observe(e));
 const R=tg.id=='moc'?[]:[...tg.children],T=tg.querySelector('.truc');let cho=0;
 const ve=()=>{cho=0;const H=innerHeight;if(T){const b=tg.getBoundingClientRect();T.style.setProperty('--d',Math.max(0,Math.min(1,(H*.72-b.top)/b.height)).toFixed(3))}for(const r of R){const b=r.getBoundingClientRect();if(b.bottom>-80&&b.top<H+80)r.style.setProperty('--p',Math.max(-1,Math.min(1,(b.top+b.height/2-H/2)/H)).toFixed(3))}};
 const goi=()=>{cho||=requestAnimationFrame(ve)};
 addEventListener('scroll',goi,{passive:true});addEventListener('resize',goi);ve()}
function hoatCanh(){
 san(document.getElementById('san-ll'),CANH_LL,5200);
 document.querySelectorAll('#hc>div').forEach(e=>e.style.setProperty('--i',[...e.parentNode.children].indexOf(e)));
 luot(document.getElementById('tg'));
 hien(document.getElementById('hc'));
 luot(document.getElementById('moc'));
 document.querySelectorAll('.rong .loi').forEach(e=>hien(e))}
