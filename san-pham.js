// Sách ngang: dàn lại toàn bộ bài viết thành trang ngang, mỗi trang giữ đúng số trang của bản in.
// Cỡ chữ tự chọn để vừa màn hình; trang nào dài thì chia thành nhiều lượt lật, không bao giờ phải cuộn.
{const $=i=>document.getElementById(i),N=201,S=MUC_LUC,A=BAI_VIET,D=DANH_MUC;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rf=t=>esc(t).replace(/\[([A-Z]+\d*(?:, ?[A-Z]+\d+)*)\]/g,'<span class="rf0">[$1]</span>');
const it=matchMedia('(prefers-reduced-motion:reduce)'),CH={c1:'Dấu mốc và giá trị truyền thống',c2:'Căn cứ, thẩm quyền và niềm tin',c3:'Kiến nghị từ vị trí người học viên'};
const HC=[[1222,'Quân công hạng Ba','1985'],[1227,'Quân công hạng Nhì','1995, 2022'],[1232,'Quân công hạng Nhất','1997, 2012'],[1237,'Độc lập hạng Ba','2002'],[1243,'Hồ Chí Minh','2007'],[1248,'Bảo vệ Tổ quốc hạng Nhất','2017'],[1253,'Lao động hạng Ba','2020'],[1258,'Bảo vệ Tổ quốc hạng Nhì','2022']];
// 1. Gom nội dung theo số trang
const T=Array.from({length:N+1},()=>({h:'',s:''}));
for(const s of S)(A.secs[s.id]||[]).forEach((k,i)=>{const t=T[k.p];t.s||=s.title;
 if(!i)t.h+=/mo-dau/.test(s.id)?`<h1 class="chuong">${CH[s.ch]}</h1>`:`<h1>${s.n?s.n+'. ':''}${esc(s.title)}</h1>`;
 t.h+=k.t=='h3'?`<h2>${esc(k.x)}</h2>`:k.t=='p'?`<p>${rf(k.x)}</p>`:k.t=='q'?`<p class="q">${esc(k.x)}</p>`
 :k.t=='fig'?`<figure class="n${Math.min(3,k.i.length)}">${k.i.map(f=>`<div><img data-src="img/f${f.o}.webp" alt=""><figcaption>${rf(f.c)}</figcaption></div>`).join('')}</figure>`
 :k.t=='medals'?`<div class="hc0">${HC.map(([i,a,n])=>`<div><img data-src="img/f${i}.webp" alt="">${a}<b>${n}</b></div>`).join('')}</div>`
 :k.t=='table'?`<table><thead><tr>${k.rows[0].map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${k.rows.slice(1).map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''});
T[3]={s:'Mục lục',h:'<h1>Mục lục</h1><div class="dm">'+S.map(s=>`${/mo-dau/.test(s.id)?`<b class="phan">${CH[s.ch]}</b>`:`<button type="button" data-p="${s.p}"><span>${s.n?s.n+'. ':''}${esc(s.title)}</span><i>${s.p}</i></button>`}`).join('')+'</div>'};
T[6]={s:'Danh mục từ viết tắt',h:'<h1>Danh mục từ viết tắt</h1><table><thead><tr><th>Viết tắt</th><th>Nội dung đầy đủ</th></tr></thead><tbody>'+[['CAND','Công an nhân dân'],['BCA','Bộ Công an'],['LLVTND','Lực lượng vũ trang nhân dân'],['ANTT','An ninh, trật tự'],['PCTN','Phòng, chống tham nhũng'],['AI','Trí tuệ nhân tạo'],['QĐ','Quyết định'],['NĐ','Nghị định'],['TT','Thông tư'],['QĐ-TTg','Quyết định của Thủ tướng Chính phủ'],['NĐ-CP','Nghị định của Chính phủ'],['TT-BCA','Thông tư của Bộ trưởng Bộ Công an']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')+'</tbody></table>'};
for(let p=190;p<196;p++)T[p]={s:'Tài liệu tham khảo',h:(p==190?'<h1>Tài liệu tham khảo</h1>':'')+D.refs[p].filter(k=>A.refs[k]).map(k=>`<p class="tk"><b>[${k}]</b> ${esc(A.refs[k].t)} ${/^https:/.test(A.refs[k].u)?`<a href="${esc(A.refs[k].u)}" target="_blank" rel="noopener">Mở nguồn</a>`:''}</p>`).join('')};
for(let p=196;p<200;p++)T[p]={s:'Danh mục hình ảnh và bảng',h:(p==196?'<h1>Danh mục hình ảnh và bảng</h1>':'')+'<div class="dm">'+D[p].map(r=>r[1]?`<button type="button" data-p="${r[1]}"><span>${esc(r[0])}</span><i>${r[1]}</i></button>`:`<b class="phan">${esc(r[0])}</b>`).join('')+'</div>'};
const nhom='<p class="nh">Nhóm tác giả <b>Thanh Liêm</b></p>';
T[1]={s:'Bìa',bia:`<div class="b0 b1"><img class="n60" src="img/60.webp" alt="60 năm"><div><p class="dv">Bộ Công an<small>Học viện Kỹ thuật và Công nghệ an ninh</small></p><strong>Bài dự thi</strong><em>Cuộc thi viết tìm hiểu</em><p class="tn">Ngày truyền thống của<br>lực lượng Thanh tra<br>Công an nhân dân</p><p class="ng0">28/5/1967 – 28/5/2027</p>${nhom}</div></div>`};
T[2]={s:'Tư cách người Công an cách mệnh',bia:`<div class="b0 b2"><h1>Tư cách<small>người Công an cách mệnh là:</small></h1><dl>${[['tự mình','cần, kiệm, liêm, chính'],['đồng sự','thân ái giúp đỡ'],['Chính phủ','tuyệt đối trung thành'],['nhân dân','kính trọng, lễ phép'],['công việc','tận tụy'],['địch','cương quyết, khôn khéo']].map(r=>`<div><dt>Đối với ${r[0]}, phải</dt><dd>${r[1]}</dd></div>`).join('')}</dl><p class="ct">Trích thư Chủ tịch Hồ Chí Minh gửi đồng chí Hoàng Mai, Giám đốc Công an Khu XII, ngày 11/3/1948 (Hồ Chí Minh: Toàn tập, Nxb. Chính trị quốc gia, Hà Nội, 2011, t.5, tr.498-499)</p></div>`};
T[200]={s:'Nhóm tác giả Thanh Liêm',bia:`<div class="b0 b3"><h1>Nhóm tác giả Thanh Liêm<small>Lớp B2VB2K4, Học viện Kỹ thuật và Công nghệ an ninh</small></h1><div class="nam">${[['son','Trần Anh Sơn'],['danh','Lê Đỗ Bá Danh'],['long','Phạm Hải Long'],['dang','Nguyễn Hải Đăng'],['khang','Hồ Lê Quốc Khang']].map(r=>`<div><img src="img/tg-${r[0]}.webp" alt=""><b>${r[1]}</b></div>`).join('')}</div><p class="ct"><a href="tac-gia.html">Xem lời giới thiệu từng thành viên</a></p></div>`};
T[201]={s:'Bìa sau',bia:`<div class="b0 b4"><img src="img/khien.webp" alt="Phù hiệu Thanh tra Bộ Công an"><div><p class="tn">Giữ gương sáng vững niềm tin<br>60 năm Thanh tra Công an nhân dân</p><p class="kh">Bản lĩnh – Liêm chính – Kỷ cương – Vì Nhân dân phục vụ</p><blockquote>“Cán bộ thanh tra phải như cái gương cho người ta soi mặt, gương mờ thì soi không được.”<cite>Chủ tịch Hồ Chí Minh, Hội nghị cán bộ thanh tra toàn quốc, 19/4/1957</cite></blockquote></div></div>`};
// 2. Dàn trang vừa khung
let W,H,doi,p=1,m=0,nho={},co=1;
try{co=+localStorage.getItem('coSach')||1}catch{}
const GAP=()=>doi?Math.round(W*.06):28;
function to(n){const t=T[n],e=document.createElement('div');e.className='trang0'+(doi?' cap2':'')+(t.bia?' bia0':'');e.style.cssText=`width:${W}px;height:${H}px`;
 e.innerHTML=t.bia||`<div class="dt0"><span><img src="img/60.webp" alt="">60 năm Thanh tra Công an nhân dân</span><span>${esc(t.s)}</span></div><div class="cot"><div class="chay">${t.h}</div></div><div class="ch0"><span class="phan0"></span><b>${n}</b></div>`;return e}
function do_(n){const k=n;if(nho[k])return nho[k];if(T[n].bia)return nho[k]={f:16,c:1};
 const e=to(n),D0=$('do');D0.append(e);const c=e.querySelector('.cot'),y=e.querySelector('.chay'),w=c.clientWidth,g=GAP();y.style.columnGap=g+'px';
 const dem=f=>{y.style.fontSize=f+'px';return Math.max(1,Math.ceil((y.scrollWidth+g)/(w+g)-.06))};
 const lon=(W>1500?25:doi&&H>420?22:18)*co,be=(doi&&H>420?17.5:16)*co;let f=be,s=dem(be);
 if(s==1)for(let x=be+.5;x<=lon;x+=.5){if(dem(x)>1)break;f=x}
 else for(let x=be+.5;x<=lon;x+=.5){if(dem(x)>s)break;f=x}
 e.remove();return nho[k]={f,c:s}}
function ve(n,k){const o=do_(n),e=to(n),y=e.querySelector('.chay');if(y){const g=GAP(),w=W-e0().x;y.style.cssText=`font-size:${o.f}px;column-gap:${g}px;transform:translateX(${-k*(w+g)}px)`;e.querySelector('.phan0').textContent=o.c>1?`Phần ${k+1}/${o.c}`:''}
 for(const i of e.querySelectorAll('[data-src]'))i.src=i.dataset.src;return e}
let e0x;const e0=()=>{if(e0x)return e0x;const e=to(4);$('do').append(e);const c=e.querySelector('.cot');e0x={x:W-c.clientWidth};e.remove();return e0x};
const ke=(n,k,d)=>{if(d>0)return k+1<do_(n).c?[n,k+1]:n<N?[n+1,0]:null;return k>0?[n,k-1]:n>1?[n-1,do_(n-1).c-1]:null};
function bao(){$('keo').value=p;$('keo').style.setProperty('--k',(p-1)/(N-1)*100+'%');if(document.activeElement!=$('so'))$('so').value=p;
 $('truoc').disabled=!ke(p,m,-1);$('sau').disabled=!ke(p,m,1);
 const s=S.filter(x=>x.p<=p).at(-1)||S[0];for(const e of $('mls').querySelectorAll('button'))e.classList.toggle('on',e.dataset.id==s.id);
 history.replaceState(null,'','#tr-'+p);for(const d of[1,-1]){const q=ke(p,m,d);if(q)for(const x of T[q[0]].h?.matchAll(/data-src="([^"]+)/g)||[])new Image().src=x[1]}}
// 3. Lật trang. Trang trước và trang sau được dàn sẵn bên dưới trang đang đọc, nên khi lật trình duyệt chỉ việc xoay các lớp có sẵn.
// Mỗi trang gồm hai nửa (hai cột) hoặc một tờ (một cột). t = 0 là chưa lật, t = 1 là đã lật xong tờ của trang đứng trước.
const O=new Map(),kh=(n,k)=>n+'_'+k,G=$('dat');let bay=null,cho=null;
function toa(n,k){const q=kh(n,k);if(O.has(q))return O.get(q);const v=ve(n,k),M=[];
 for(const c of doi?['tr','ph']:['mot']){const h=document.createElement('div');h.className='nua '+c;h.append(c=='tr'?v.cloneNode(true):v);const b=document.createElement('i');b.className='bong';h.append(b);h.bong=b;M.push(h)}
 const o={n,k,M,anh:Promise.all(M.flatMap(h=>[...h.querySelectorAll('img')].map(i=>i.decode?.().catch(()=>{}))))};O.set(q,o);for(const h of M){h.style.zIndex=0;h.inert=true;G.append(h)}return o}
const dat0=(h,z,hien)=>{h.style.zIndex=z;h.style.transform='';h.bong.style.opacity=0;h.inert=!hien;h.classList.toggle('hien',!!hien)};
let ranh;function on(){clearTimeout(ranh);const cu=toa(p,m);for(const o of O.values())for(const h of o.M)dat0(h,o==cu?3:1,o==cu);
 ranh=setTimeout(()=>{const giu=new Set([kh(p,m)]);for(const d of[1,-1]){const q=ke(p,m,d);if(q){giu.add(kh(...q));toa(...q)}}for(const[q,o]of O)if(!giu.has(q)){o.M.forEach(h=>h.remove());O.delete(q)}},60)}
const lam=()=>{for(const o of O.values())o.M.forEach(h=>h.remove());O.clear();on()};
// Trạng thái của tờ giấy tại thời điểm t: [phần tử, transform, độ đậm bóng]
const the=(a,b,t)=>doi?[[a.M[1],`perspective(4200px) rotateY(${-180*t}deg)`,.5*Math.sin(Math.PI*Math.min(t,.5))],[b.M[0],`perspective(4200px) rotateY(${180-180*t}deg)`,.5*Math.sin(Math.PI*Math.min(1-t,.5))],[b.M[1],'none',.38*(1-t)],[a.M[0],'none',.38*t]]
 :[[a.M[0],`perspective(1500px) translateX(${-104*t}%) rotateY(${-16*Math.sin(Math.PI*t)}deg)`,0],[b.M[0],`translateX(${9*(1-t)}%)`,.42*(1-t)]];
function xep(a,b){for(const o of O.values())for(const h of o.M)dat0(h,0);if(doi){b.M[1].style.zIndex=2;a.M[0].style.zIndex=2;b.M[0].style.zIndex=4;a.M[1].style.zIndex=5}else{b.M[0].style.zIndex=2;a.M[0].style.zIndex=4}}
const ap=(a,b,t)=>{for(const[h,x,g]of the(a,b,t)){h.style.transform=x;h.bong.style.opacity=g}};
function chay(a,b,t0,t1,ms,ez,het){const K=16,F=Array.from({length:K+1},(_,i)=>the(a,b,t0+(t1-t0)*i/K)),A=F[0].flatMap((r,j)=>[r[0].animate(F.map(f=>({transform:f[j][1]})),{duration:ms,easing:ez,fill:'both'}),r[0].bong.animate(F.map(f=>({opacity:f[j][2]})),{duration:ms,easing:ez,fill:'both'})]);
 const f=()=>{if(bay!=f)return;bay=null;A.forEach(x=>x.cancel());het();const c=cho;cho=null;c?.()};f.nhanh=()=>A.forEach(x=>x.updatePlaybackRate(3.2));bay=f;A[0].onfinish=f}
const xong=()=>{cho=null;don=0;keo=null;let i=0;while(bay&&i++<3)bay()};
let luot=0,keo=null,don=0;
function sang(n,k,d){if(keo)return;if(bay){cho=()=>sang(n,k,d);bay.nhanh?.();return}if(n==p&&k==m)return;const cu=toa(p,m),moi=toa(n,k),l=++luot;p=n;m=k;bao();
 if(it.matches||!d)return on();const[a,b]=d>0?[cu,moi]:[moi,cu],di=()=>{if(l!=luot||bay!=di)return;bay=null;chay(a,b,d>0?0:1,d>0?1:0,don?260:doi?900:460,doi?'cubic-bezier(.42,.02,.2,1)':'cubic-bezier(.25,.6,.2,1)',on)};bay=di;
 clearTimeout(ranh);xep(a,b);ap(a,b,d>0?0:1);
 // chờ ảnh giải mã và trang được vẽ xong rồi mới chuyển động, tránh khựng ở khung hình đầu
 Promise.race([moi.anh,new Promise(r=>setTimeout(r,220))]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(di)))}
const tiep=()=>{const x=Math.sign(don);if(!x)return;don-=x;buoc(x);if(don)cho=tiep},buoc=d=>{if(bay){don=Math.max(-3,Math.min(3,don+d));cho=don?tiep:null;bay.nhanh?.();return}const q=ke(p,m,d);if(q)sang(...q,d);else don=0},toi=()=>buoc(1),lui=()=>buoc(-1);
const den=n=>{n=Math.min(N,Math.max(1,n|0));if(n!=p)sang(n,0,n>p?1:-1);else if(m)sang(n,0,-1)};
function dung(){const k=$('sk'),cw=k.clientWidth,ch=k.clientHeight,d=cw>=640&&cw>ch*1.05,le=cw>860?150:d?100:20,w=Math.min(cw-le,1760)&~1,h=ch-(ch>420?24:10);
 if(w==W&&h==H)return;const r=m/(nho[p]?.c||1);xong();W=w;H=h;doi=d;nho={};e0x=null;m=Math.min(do_(p).c-1,Math.floor(r*do_(p).c+.001));
 $('dat').style.cssText=`width:${W}px;height:${H}px`;lam();bao()}
const tuHash=()=>{const x=location.hash.match(/^#tr-(\d+)$/);return x?Math.min(N,Math.max(1,+x[1])):null};
p=tuHash()??1;
$('mls').innerHTML=S.filter(s=>!/mo-dau/.test(s.id)).map(s=>`<button type="button" data-id="${s.id}" data-p="${s.p}"><span>${s.n?s.n+'. ':''}${esc(s.title)}</span><small>${s.p}</small></button>`).join('')+'<button type="button" data-p="200"><span>Nhóm tác giả Thanh Liêm</span><small>200</small></button>';
dung();document.fonts.ready.then(()=>{nho={};W=0;dung()});
let h;new ResizeObserver(()=>{clearTimeout(h);h=setTimeout(dung,120)}).observe($('sk'));
addEventListener('hashchange',()=>{const i=tuHash();if(i)den(i)});
// 4. Điều khiển
$('truoc').onclick=lui;$('sau').onclick=toi;
$('dat').onclick=e=>{if(bay)return;const b=e.target.closest('[data-p]');if(b)return den(+b.dataset.p);if(e.target.closest('a')||String(getSelection()))return;const r=$('dat').getBoundingClientRect(),x=(e.clientX-r.left)/r.width;x>.7?toi():x<.3&&lui()};
$('keo').oninput=e=>{$('so').value=e.target.value;e.target.style.setProperty('--k',(e.target.value-1)/(N-1)*100+'%')};$('keo').onchange=e=>den(+e.target.value);
$('so').onfocus=e=>e.target.select();$('den').onsubmit=e=>{e.preventDefault();const n=parseInt($('so').value);$('so').blur();if(n)den(n);bao()};$('so').onblur=()=>setTimeout(bao);
addEventListener('keydown',e=>{if($('to2').open||e.target.tagName=='INPUT')return;if(['ArrowRight','ArrowDown','PageDown'].includes(e.key)){e.preventDefault();toi()}if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();lui()}});
let lan=0;$('sk').addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();const t=performance.now();if(t-lan<650||Math.abs(e.deltaY)+Math.abs(e.deltaX)<8)return;lan=t;(e.deltaY||e.deltaX)>0?toi():lui()},{passive:false});
// Vuốt: tờ giấy đi theo ngón tay, thả ra thì lật nốt hoặc trở lại
{let q;const c=$('sk'),phong=()=>(window.visualViewport?.scale||1)>1.05;
c.addEventListener('touchstart',e=>{q=e.touches.length==1&&!phong()?{x:e.touches[0].clientX,y:e.touches[0].clientY,l:performance.now()}:null},{passive:true});
c.addEventListener('touchmove',e=>{if(!q||e.touches.length>1){if(keo)tha(0);q=null;return}const x=e.touches[0].clientX-q.x,y=e.touches[0].clientY-q.y;
 if(!keo){if(q.bo||Math.abs(x)<9&&Math.abs(y)<9)return;if(Math.abs(x)<1.2*Math.abs(y)||bay||it.matches){q.bo=Math.abs(x)<1.2*Math.abs(y);return}
  const d=x<0?1:-1,g=ke(p,m,d);if(!g)return;const cu=toa(p,m),moi=toa(...g);clearTimeout(ranh);keo={d,g,a:d>0?cu:moi,b:d>0?moi:cu,t:0,x0:x};xep(keo.a,keo.b)}
 const f=Math.max(0,Math.min(1,-(x-keo.x0)*keo.d/(W*(doi?.8:.95))));keo.t=f;ap(keo.a,keo.b,keo.d>0?f:1-f)},{passive:true});
const tha=v=>{const k=keo;keo=null;const f=k.t,di=f>.3||v>.35,t=k.d>0?f:1-f,den=di?(k.d>0?1:0):(k.d>0?0:1);if(di){[p,m]=k.g;luot++;bao()}
 chay(k.a,k.b,t,den,Math.max(160,(doi?620:380)*(di?1-f:f)),'cubic-bezier(.2,.6,.3,1)',on)};
c.addEventListener('touchend',e=>{if(!q)return;const t=e.changedTouches[0],x=t.clientX-q.x,y=t.clientY-q.y,v=Math.abs(x)/(performance.now()-q.l);const b=q.bo;q=null;if(keo)return tha(x*keo.d<0?v:0);if(!b&&Math.abs(x)>40&&Math.abs(x)>1.3*Math.abs(y)&&!phong())x<0?toi():lui()});
c.addEventListener('touchcancel',()=>{q=null;if(keo)tha(0)})}
const chinh=d=>{co=Math.min(1.6,Math.max(.8,Math.round((co+d)*10)/10));try{localStorage.setItem('coSach',co)}catch{}const r=m/do_(p).c;xong();nho={};m=Math.min(do_(p).c-1,Math.floor(r*do_(p).c+.001));lam();bao()};
$('be').onclick=()=>chinh(-.1);$('lon').onclick=()=>chinh(.1);
const ml=v=>{$('mls').hidden=!v;if(v)$('mls').querySelector('.on')?.scrollIntoView({block:'center'})};
$('mucl').onclick=e=>{e.stopPropagation();ml($('mls').hidden)};addEventListener('click',e=>{if(!$('mls').contains(e.target))ml(false)});
$('mls').onclick=e=>{const b=e.target.closest('button');if(b){den(+b.dataset.p);ml(false)}};
$('phong').onclick=()=>{$('cuon').innerHTML=`<img src="sach/${String(p).padStart(3,'0')}.webp" alt="Trang ${p} của bản in" draggable="false">`;$('to2').showModal();$('cuon').scrollTo(0,0)};
$('dong').onclick=()=>$('to2').close();
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{if(document.fullscreenElement)return document.exitFullscreen();await $('sach').requestFullscreen();screen.orientation?.lock?.('landscape').catch(()=>{})};
window.sach={do_,get p(){return[p,m,do_(p)]},N}}
