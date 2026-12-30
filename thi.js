// Thi trắc nghiệm: chấm trên máy người xem. Có mayChu trong cau-hinh.js thì gửi tên, đơn vị, điểm, thời gian để xếp hạng; không có thì chỉ lưu trên máy.
{const T=TRAC_NGHIEM,G=document.getElementById('tn'),SO=20,PHUT=15;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tron=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const MAY=(window.CAU_HINH||{}).mayChu,doc=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let ai=doc('nguoiThi')||{ten:'',donVi:''},giay=0,t0,bx=null,ky='ngay',hang=null,tt='';
// Bảng xếp hạng. Mỗi người giữ kết quả tốt nhất trong kỳ; cùng điểm thì làm nhanh hơn xếp trên. Ngày tính theo giờ Việt Nam, tuần từ thứ Hai.
const KY={ngay:'Hôm nay',tuan:'Tuần này',thang:'Tháng này'},khoa=r=>(r.ten+'|'+r.donVi).toLowerCase().replace(/\s+/g,' ');
const dauKy=()=>{const g=7*36e5,v=new Date(Date.now()+g),n=Date.UTC(v.getUTCFullYear(),v.getUTCMonth(),v.getUTCDate())-g;return{ngay:n,tuan:n-(v.getUTCDay()+6)%7*864e5,thang:Date.UTC(v.getUTCFullYear(),v.getUTCMonth(),1)-g}};
const tuMay=()=>{const d=dauKy(),L=doc('ketQuaThi')||[],o={};for(const k in KY){const m={};for(const r of L)if(r.luc>=d[k]){const c=m[khoa(r)];if(!c||r.diem>c.diem||r.diem==c.diem&&r.giay<c.giay)m[khoa(r)]=r}o[k]=Object.values(m).sort((a,b)=>b.diem-a.diem||a.giay-b.giay)}return o};
function veBang(){const E=G.querySelector('.bxh');if(!E)return;const D=bx?.[ky],toi=khoa(ai);
 E.innerHTML=`<h2>Bảng xếp hạng</h2><div class="ky" role="group" aria-label="Kỳ xếp hạng">${Object.keys(KY).map(k=>`<button type="button" data-ky="${k}" aria-pressed="${k==ky}">${KY[k]}</button>`).join('')}</div>`
 +(tt?`<p class="trong0">${tt}</p>`:!D?'<p class="trong0">Đang tải bảng xếp hạng…</p>':!D.length?`<p class="trong0">${KY[ky]} chưa có kết quả nào. Bạn hãy là người đầu tiên.</p>`
 :`<table><thead><tr><th>Hạng</th><th>Họ và tên</th><th>Điểm</th><th>Thời gian</th></tr></thead><tbody>${D.map((r,i)=>`<tr class="${i<3?'h'+(i+1):''}${khoa(r)==toi?' toi':''}"><td><b>${i+1}</b></td><td>${esc(r.ten)}<small>${esc(r.donVi)}</small></td><td>${r.diem}/${SO}</td><td>${dongHo(r.giay)}</td></tr>`).join('')}</tbody></table>`)
 +(MAY?'':'<p class="trong0">Bảng này mới ghi kết quả thi trên máy của bạn.</p>');
 const H=G.querySelector('.hang0');if(H)H.innerHTML=hang?hang:''}
const goi=async o=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);try{const r=await(await fetch(MAY,{...o,signal:c.signal})).json();if(!r.ok)throw 0;return r}finally{clearTimeout(t)}};
async function taiBang(){tt='';if(!MAY){bx=tuMay();return veBang()}veBang();try{bx=await goi()}catch{tt='Chưa tải được bảng xếp hạng. <button type="button" class="lk1" data-tai="1">Tải lại</button>'}veBang()}
let cuoi;
async function guiDiem(){if(!MAY){hang='';bx=tuMay();return veBang()}tt='';hang='Đang gửi kết quả lên bảng xếp hạng…';veBang();
 try{const r=await goi({method:'POST',body:JSON.stringify({viec:'thi',...cuoi})});bx=r;hang=`Hạng của bạn: <b>${r.hang.ngay}</b> hôm nay, <b>${r.hang.tuan}</b> tuần này, <b>${r.hang.thang}</b> tháng này`}
 catch{hang='Chưa gửi được kết quả lên bảng xếp hạng. <button type="button" class="lk1" data-gui="1">Gửi lại</button>';if(!bx)tt='Chưa tải được bảng xếp hạng.'}veBang()}
let de,vt,che,het,dh;
const nguon=q=>`<p class="ng"><a href="san-pham.html#tr-${q.p}">Xem trang ${q.p} trong sách</a><a href="./#${q.s}">Đọc mục liên quan</a></p>`;
const dongHo=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
function dau(){clearInterval(dh);G.innerHTML=`<p class="dan">Câu hỏi được soạn từ nội dung bài dự thi của nhóm Thanh Liêm.</p>
<div class="the vaothi"><dl><div><dt>${SO}</dt><dd>câu hỏi</dd></div><div><dt>${PHUT}</dt><dd>phút làm bài</dd></div><div><dt>4</dt><dd>lựa chọn mỗi câu</dd></div></dl>
<form id="tt0" class="bieu" novalidate><div class="haio"><p class="o0"><label for="ht">Họ và tên</label><input id="ht" name="ten" maxlength="60" autocomplete="name" required value="${esc(ai.ten)}"></p>
<p class="o0"><label for="dvi">Đơn vị hoặc lớp</label><input id="dvi" name="donVi" maxlength="80" autocomplete="organization" required value="${esc(ai.donVi)}"></p></div>
<p class="gc">Họ tên, đơn vị, điểm và thời gian làm bài sẽ hiện trên bảng xếp hạng. Nộp bài xong có đáp án và giải thích. Hết giờ, bài được nộp tự động.</p>
<p class="loi0" role="alert"></p><button class="b vang">Bắt đầu thi</button></form></div>
<div class="the bxh"></div>`;hang=null;
 G.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.target,s=x=>x.value.trim().replace(/\s+/g,' '),v={ten:s(f.ten),donVi:s(f.donVi)},x=v.ten.length<2?[f.ten,'Bạn hãy nhập họ và tên trước khi thi.']:v.donVi.length<2?[f.donVi,'Bạn hãy nhập đơn vị hoặc lớp trước khi thi.']:0;
  if(x){f.querySelector('.loi0').textContent=x[1];x[0].focus();return}ai=v;ghi('nguoiThi',ai);batDau('thi')};taiBang()}
function batDau(c){che=c;t0=Date.now();vt=0;de=tron(T).slice(0,c=='thi'?SO:T.length).map(q=>({q,d:tron([0,1,2,3]),c:null}));
 clearInterval(dh);if(c=='thi'){het=Date.now()+PHUT*6e4;dh=setInterval(()=>{const s=Math.max(0,Math.round((het-Date.now())/1000)),e=G.querySelector('.gio');if(e){e.textContent=dongHo(s);e.classList.toggle('gap',s<60)}if(!s)nop()},500)}
 cau();cuon()}
const cuon=()=>scrollTo({top:0,behavior:'instant'});
function cau(){const x=de[vt],L=che=='luyen',xong=L&&x.c!=null,n=de.filter(y=>y.c!=null).length;
 G.innerHTML=`<div class="tt"><span>Câu ${vt+1} trên ${de.length}</span>${L?`<span>Đúng ${de.filter(y=>y.c===0).length}/${n}</span>`:`<span class="gio" aria-live="off">${dongHo(Math.max(0,Math.round((het-Date.now())/1000)))}</span>`}</div>
<div class="tien"><i style="width:${n/de.length*100}%"></i></div>
<div class="the"><h2>${esc(x.q.q)}</h2><div class="pa">${x.d.map((k,i)=>`<button type="button" data-k="${k}" class="${xong?(k==0?'dung1':k==x.c?'sai1':''):k===x.c?'chon1':''}"${xong?' disabled':''} aria-pressed="${k===x.c}"><b>${'ABCD'[i]}</b><span>${esc(x.q.d[k])}</span></button>`).join('')}</div>
${xong?`<div class="gt"><b>${x.c==0?'Đúng rồi.':'Chưa đúng.'}</b> ${esc(x.q.g)}${nguon(x.q)}</div>`:''}</div>
<div class="di"><button type="button" class="b" data-d="-1"${vt?'':' disabled'}>Câu trước</button>${vt<de.length-1?'<button type="button" class="b vang" data-d="1">Câu sau</button>':`<button type="button" class="b vang" data-n="1">${L?'Xem kết quả':'Nộp bài'}</button>`}</div>
${L?'':`<div class="o">${de.map((y,i)=>`<button type="button" data-i="${i}" class="${y.c!=null?'da':''}${i==vt?' nay':''}" aria-label="Câu ${i+1}${y.c!=null?', đã trả lời':''}">${i+1}</button>`).join('')}</div><p class="giua1"><button type="button" class="lk1" data-n="1">Nộp bài sớm</button></p>`}
<p class="bao" role="status"></p>`}
let hoiNop=false;
function xinNop(){const c=de.filter(x=>x.c==null).length;if(che=='thi'&&c&&!hoiNop){hoiNop=true;G.querySelector('.bao').textContent=`Bạn còn ${c} câu chưa trả lời. Bấm nộp bài lần nữa để nộp luôn.`;return}nop()}
function nop(){clearInterval(dh);hoiNop=false;const L=che=='luyen',ds=L?de.filter(x=>x.c!=null):de,d=ds.filter(x=>x.c===0).length,m=ds.length,t=m?d/m:0;
 giay=Math.min(PHUT*60,Math.max(1,Math.round((Date.now()-t0)/1000)));cuoi={...ai,diem:d,giay};const vao=de.some(x=>x.c!=null)&&giay>=10;if(vao&&!MAY)ghi('ketQuaThi',[...(doc('ketQuaThi')||[]),{...cuoi,luc:Date.now()}].slice(-200));
 G.innerHTML=`<div class="kqt"><p>Kết quả bài thi</p><strong>${d}<small>/${m}</small></strong><p class="tg1">${esc(ai.ten)}, làm bài trong ${dongHo(giay)}</p><p>${!vao?'Bài nộp trống hoặc quá nhanh nên không tính vào bảng xếp hạng.':t>=.9?'Xuất sắc. Bạn nắm rất chắc nội dung bài dự thi.':t>=.7?'Khá tốt. Xem lại các câu sai bên dưới để nắm chắc hơn.':t>=.5?'Bạn đã nắm được những nét chính. Hãy đọc lại các trang được gợi ý.':'Hãy đọc lại các trang được gợi ý bên dưới rồi thi lại.'}</p>
<div class="di"><button type="button" class="b vang" data-c="${che}">Thi lại</button><button type="button" class="b" data-v="1">Về trang bắt đầu</button></div><p class="hang0" role="status"></p></div><div class="the bxh"></div>
${m?`<h2 class="xl">Xem lại bài làm</h2>`:''}${ds.map((x,i)=>`<div class="the lai ${x.c===0?'d':'s'}"><h3>${i+1}. ${esc(x.q.q)}</h3>${x.c===0?'':`<p class="s0">${x.c==null?'Bạn chưa trả lời':'Bạn chọn: '+esc(x.q.d[x.c])}</p>`}<p class="d0">Đáp án: ${esc(x.q.d[0])}</p><p>${esc(x.q.g)}</p>${nguon(x.q)}</div>`).join('')}`;cuon();hang=null;vao?guiDiem():taiBang()}
G.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.ky){ky=D.ky;veBang();return G.querySelector(`[data-ky=${ky}]`).focus({preventScroll:true})}if(D.tai)return taiBang();if(D.gui)return guiDiem();if(b.closest('form'))return;
 if(D.c)return batDau(D.c);if(D.v)return dau(),cuon();if(D.n)return xinNop();
 hoiNop=false;
 if(D.k!=null){de[vt].c=+D.k;cau();return G.querySelector(che=='luyen'?'.di .vang':`[data-k="${D.k}"]`)?.focus({preventScroll:true})}
 if(D.d)vt+=+D.d;else if(D.i)vt=+D.i;else return;cau();if(G.getBoundingClientRect().top<0)cuon()};
dau()}
