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
let W,H,doi,p=1,m=0,nho={},co=1,ban=null;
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
// 3. Lật trang: hai cột thì nửa trang xoay quanh gáy sách, một cột thì cả trang xoay quanh mép trái
const xong=()=>{if(ban){const f=ban;ban=null;f()}};
function sang(n,k,d){xong();if(n==p&&k==m)return;const cu=ve(p,m),moi=ve(n,k),G=$('dat');p=n;m=k;bao();
 const ket=()=>{G.replaceChildren(moi)};if(it.matches||!d){ket();return}
 const nua=(e,ben)=>{const h=document.createElement('div');h.className='nua '+ben;h.append(e.cloneNode(true));return h},la=document.createElement('div');la.className='la';
 if(doi){la.append(nua(d>0?cu:moi,'ph mat'),nua(d>0?moi:cu,'tr mat sau0'));G.replaceChildren(nua(d>0?cu:moi,'tr'),nua(d>0?moi:cu,'ph'),la)}
 else{la.classList.add('mot');la.append(d>0?cu:moi);G.replaceChildren(d>0?moi:cu,la)}
 const a=doi?-180:-100,an=la.animate(d>0?[{transform:'rotateY(0)'},{transform:`rotateY(${a}deg)`}]:[{transform:`rotateY(${a}deg)`},{transform:'rotateY(0)'}],{duration:doi?760:480,easing:'cubic-bezier(.45,.05,.3,1)',fill:'both'});
 ban=()=>{an.cancel();ket()};an.onfinish=xong}
const toi=()=>{const q=ke(p,m,1);if(q)sang(...q,1)},lui=()=>{const q=ke(p,m,-1);if(q)sang(...q,-1)};
const den=n=>{n=Math.min(N,Math.max(1,n|0));if(n!=p)sang(n,0,n>p?1:-1);else if(m)sang(n,0,-1)};
function dung(){const k=$('sk'),cw=k.clientWidth,ch=k.clientHeight,d=cw>=640&&cw>ch*1.05,le=cw>860?150:d?100:20,w=Math.min(cw-le,1760),h=ch-(ch>420?24:10);
 if(w==W&&h==H)return;const r=m/(nho[p]?.c||1);xong();W=w;H=h;doi=d;nho={};e0x=null;m=Math.min(do_(p).c-1,Math.floor(r*do_(p).c+.001));
 $('dat').style.cssText=`width:${W}px;height:${H}px`;$('dat').replaceChildren(ve(p,m));bao()}
const tuHash=()=>{const x=location.hash.match(/^#tr-(\d+)$/);return x?Math.min(N,Math.max(1,+x[1])):null};
p=tuHash()??1;
$('mls').innerHTML=S.filter(s=>!/mo-dau/.test(s.id)).map(s=>`<button type="button" data-id="${s.id}" data-p="${s.p}"><span>${s.n?s.n+'. ':''}${esc(s.title)}</span><small>${s.p}</small></button>`).join('')+'<button type="button" data-p="200"><span>Nhóm tác giả Thanh Liêm</span><small>200</small></button>';
dung();document.fonts.ready.then(()=>{nho={};W=0;dung()});
let h;new ResizeObserver(()=>{clearTimeout(h);h=setTimeout(dung,120)}).observe($('sk'));
addEventListener('hashchange',()=>{const i=tuHash();if(i)den(i)});
// 4. Điều khiển
$('truoc').onclick=lui;$('sau').onclick=toi;
$('dat').onclick=e=>{const b=e.target.closest('[data-p]');if(b)return den(+b.dataset.p);if(e.target.closest('a')||String(getSelection()))return;const r=$('dat').getBoundingClientRect(),x=(e.clientX-r.left)/r.width;x>.7?toi():x<.3&&lui()};
$('keo').oninput=e=>{$('so').value=e.target.value;e.target.style.setProperty('--k',(e.target.value-1)/(N-1)*100+'%')};$('keo').onchange=e=>den(+e.target.value);
$('so').onfocus=e=>e.target.select();$('den').onsubmit=e=>{e.preventDefault();const n=parseInt($('so').value);$('so').blur();if(n)den(n);bao()};$('so').onblur=()=>setTimeout(bao);
addEventListener('keydown',e=>{if($('to2').open||e.target.tagName=='INPUT')return;if(['ArrowRight','ArrowDown','PageDown'].includes(e.key)){e.preventDefault();toi()}if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();lui()}});
let lan=0;$('sk').addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();const t=performance.now();if(t-lan<650||Math.abs(e.deltaY)+Math.abs(e.deltaX)<8)return;lan=t;(e.deltaY||e.deltaX)>0?toi():lui()},{passive:false});
{let q;const c=$('sk');c.addEventListener('touchstart',e=>q=e.touches.length==1?[e.touches[0].clientX,e.touches[0].clientY]:null,{passive:true});
c.addEventListener('touchend',e=>{if(!q)return;const t=e.changedTouches[0],x=t.clientX-q[0],y=t.clientY-q[1];q=null;if(Math.abs(x)>40&&Math.abs(x)>1.3*Math.abs(y)&&(window.visualViewport?.scale||1)<1.05)x<0?toi():lui()})}
const chinh=d=>{co=Math.min(1.6,Math.max(.8,Math.round((co+d)*10)/10));try{localStorage.setItem('coSach',co)}catch{}const r=m/do_(p).c;xong();nho={};m=Math.min(do_(p).c-1,Math.floor(r*do_(p).c+.001));$('dat').replaceChildren(ve(p,m));bao()};
$('be').onclick=()=>chinh(-.1);$('lon').onclick=()=>chinh(.1);
const ml=v=>{$('mls').hidden=!v;if(v)$('mls').querySelector('.on')?.scrollIntoView({block:'center'})};
$('mucl').onclick=e=>{e.stopPropagation();ml($('mls').hidden)};addEventListener('click',e=>{if(!$('mls').contains(e.target))ml(false)});
$('mls').onclick=e=>{const b=e.target.closest('button');if(b){den(+b.dataset.p);ml(false)}};
$('phong').onclick=()=>{$('cuon').innerHTML=`<img src="sach/${String(p).padStart(3,'0')}.webp" alt="Trang ${p} của bản in" draggable="false">`;$('to2').showModal();$('cuon').scrollTo(0,0)};
$('dong').onclick=()=>$('to2').close();
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{if(document.fullscreenElement)return document.exitFullscreen();await $('sach').requestFullscreen();screen.orientation?.lock?.('landscape').catch(()=>{})};
window.sach={do_,get p(){return[p,m,do_(p)]},N}}
