{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const HOME=['trang-chu','luc-luong','phan-thuong','doc-bai','hoi-dap'];if(location.hash=='#tac-gia')location.replace('tac-gia.html');
const MOC=[['1948','Nghị định số 463/NĐ-NV đặt chức danh Thanh tra Công an, mốc tiền thân','c1-1'],['1967','Thành lập Ban Thanh tra Bộ Công an ngày 28/5','c1-2'],['1976','Chỉ thị số 23/CT-BNV tăng cường thanh tra, giải quyết khiếu tố','c1-3'],['1983','Quy định chức năng Ban Thanh tra ở Công an địa phương','c1-3'],['1989','Ban Thanh tra chuyển sang trực thuộc Bộ trưởng','c1-3'],['2006','Nghị định số 63/2006/NĐ-CP về Thanh tra CAND','c1-4'],['2014','Nghị định số 41/2014/NĐ-CP','c1-4'],['2021','Nghị định số 25/2021/NĐ-CP sửa đổi, bổ sung','c1-4'],['2025','Luật Thanh tra mới, Nghị định số 273/2025/NĐ-CP và danh hiệu Anh hùng LLVTND','c1-5'],['2027','Kỷ niệm 60 năm Ngày truyền thống, 28/5/2027','c1-8']];
const HC=[[1222,'Quân công hạng Ba','1985'],[1227,'Quân công hạng Nhì','1995, 2022'],[1232,'Quân công hạng Nhất','1997, 2012'],[1237,'Độc lập hạng Ba','2002'],[1243,'Hồ Chí Minh','2007'],[1248,'Bảo vệ Tổ quốc hạng Nhất','2017'],[1253,'Lao động hạng Ba','2020'],[1258,'Bảo vệ Tổ quốc hạng Nhì','2022']];
const hcH=HC.map(([i,t,n])=>`<div><img src="img/f${i}.webp" alt="">Huân chương ${t}<b>${n}</b></div>`).join('');
const CAU={c0:['Mở đầu'],c1:['Dấu mốc và giá trị truyền thống','f1516'],c2:['Căn cứ, thẩm quyền và niềm tin','f1665'],c3:['Kiến nghị từ vị trí người học viên','f2788'],c4:['Kết thúc']};
$('moc').innerHTML='<i class="truc" aria-hidden="true"></i>'+[...MOC].reverse().map(([n,t,h])=>`<li class="ke"><a href="#${h}"><b>${n}</b>${t}</a></li>`).join('');
const doc=matchMedia('(max-width:600px)').matches,anhYT=i=>`https://i.ytimg.com/vi/${i}/hqdefault.jpg`;
$('phim').innerHTML=((window.CAU_HINH||{}).phimLucLuong||[]).map(p=>{const tep=/\.(mp4|webm)$/i.test(p.ma),d=tep&&doc&&p.maDoc,m=d?p.maDoc:p.ma;
 return `<figure class="${tep?'chinh':''}"><div class="video${d?' doc':''}">${tep?`<video controls playsinline preload="none" poster="${esc(m.replace(/\.\w+$/,'.webp'))}" src="${esc(m)}"></video>`:`<button type="button" class="yt" data-ma="${esc(p.ma)}" aria-label="Phát video: ${esc(p.ten)}"><img src="${anhYT(encodeURIComponent(p.ma))}" alt="" loading="lazy"></button>`}</div><figcaption><b>${esc(p.ten)}</b>${esc(p.nguon)}${tep?'':` · <a href="https://www.youtube.com/watch?v=${encodeURIComponent(p.ma)}" target="_blank" rel="noopener">Xem trên YouTube</a>`}</figcaption></figure>`}).join('');
$('phim').onclick=e=>{const b=e.target.closest('.yt');if(b)b.outerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.ma)}?autoplay=1" title="Video YouTube" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`};
new IntersectionObserver(e=>$('top').classList.toggle('an-logo',e.at(-1).isIntersecting),{rootMargin:'-40px 0px 0px'}).observe($('cq'));
$('hc').innerHTML=hcH;
for(const v of document.querySelectorAll('.video')){const id=(window.CAU_HINH||{})[v.dataset.v];if(!id)continue;v.hidden=false;v.classList.remove('san');
 v.innerHTML=/\.(mp4|webm)$/i.test(id)?`<video controls preload="metadata" src="${esc(id)}"></video>`:`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="Video giới thiệu" allowfullscreen loading="lazy"></iframe>`}
const S=MUC_LUC,by=Object.fromEntries(S.map(s=>[s.id,s]));
const li=s=>`<li><a href="#${s.id}"><i>${s.n||''}</i><span>${esc(s.title)}</span><small>tr. ${s.p}</small></a></li>`;
$('ba').innerHTML=['c1','c2','c3'].map(c=>`<section><header><img src="img/${CAU[c][1]}.webp" alt="" loading="lazy"><div><h3>${CAU[c][0]}</h3></div></header><ol>${S.filter(s=>s.ch==c).map(li).join('')}</ol></section>`).join('');
$('ml').innerHTML=Object.keys(CAU).map(c=>`<b>${CAU[c][0]}</b>${S.filter(s=>s.ch==c).map(s=>`<a href="#${s.id}">${s.n?s.n+'. ':''}${esc(s.title)}</a>`).join('')}`).join('');
let art;const load=()=>art||=new Promise((ok,no)=>{const e=document.createElement('script');e.src='bai-viet.js';e.onload=()=>ok(window.BAI_VIET);e.onerror=()=>{art=null;no()};document.head.append(e)});
const rf=t=>esc(t).replace(/\[([A-Z]+\d*(?:, ?[A-Z]+\d+)*)\]/g,(m,a)=>a.split(/, ?/).map(k=>`<button class="rf" type="button" data-r="${k}">[${k}]</button>`).join(' '));
function show(A,s,b){let pg=0;const pm=p=>p!=pg?(pg=p,`<span class="tg0">Trang ${p}</span>`):'';
 const c=CAU[s.ch],i=S.indexOf(s);
 let h=`<p class="cau">${c[0]}</p><h1>${s.n?s.n+'. ':''}${esc(s.title)}</h1>`;
 if(s.id=='tai-lieu')h+='<div class="refs">'+Object.entries(A.refs).map(([k,r])=>`<p><b>[${k}]</b> ${esc(r.t)} ${/^https:/.test(r.u)?`<a href="${esc(r.u)}" target="_blank" rel="noopener">Mở nguồn</a>`:''}</p>`).join('')+'</div>';
 else A.secs[s.id].forEach((k,n)=>{const id=`id="${s.id}--${n}"`;h+=pm(k.p);
  if(k.t=='h3')h+=`<h2 ${id}>${esc(k.x)}</h2>`;else if(k.t=='p')h+=`<p ${id}>${rf(k.x)}</p>`;else if(k.t=='q')h+=`<p class="q">${esc(k.x)}</p>`;
  else if(k.t=='fig')h+=`<figure>${k.i.map(f=>`<div><img loading="lazy" src="img/f${f.o}.webp" alt=""><figcaption>${rf(f.c)}</figcaption></div>`).join('')}</figure>`;
  else if(k.t=='medals')h+=`<div class="hc">${hcH}</div>`;
  else if(k.t=='table')h+=`<div class="bg"><table><thead><tr>${k.rows[0].map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${k.rows.slice(1).map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`});
 h+=`<div class="tiep">${S[i-1]?`<a href="#${S[i-1].id}">Mục trước<br>${esc(S[i-1].title)}</a>`:''}${S[i+1]?`<a href="#${S[i+1].id}">Mục sau<br>${esc(S[i+1].title)}</a>`:''}</div>`;
 $('bai').innerHTML=h;$('vt').textContent=(s.n?s.n+'. ':'')+s.title;
 for(const a of $('ml').querySelectorAll('a')){const on=a.hash=='#'+s.id;a.classList.toggle('on',on);if(on)$('ml').scrollTop=a.offsetTop-160}
 const e=b!=null&&$(`${s.id}--${b}`);if(e){e.classList.add('nhay');e.scrollIntoView({block:'center',behavior:'instant'})}else scrollTo({top:0,behavior:'instant'})}
async function route(){const [id,b]=(location.hash.slice(1)||'trang-chu').split('--'),s=by[id];$('ml').classList.remove('mo');
 $('home').hidden=!!s;$('doc').hidden=!s;
 for(const a of document.querySelectorAll('nav a'))a.classList.toggle('on',!a.pathname.endsWith('.html')&&a.hash==(s?'#doc-bai':'#'+id));
 if(s){$('bai').innerHTML='<p>Đang tải nội dung…</p>';try{show(await load(),s,b)}catch{$('bai').innerHTML='<p>Không tải được nội dung. Kiểm tra kết nối mạng rồi mở lại mục này.</p>'}}
 else if(id=='trang-chu')scrollTo({top:0,behavior:'instant'});else $(id)?.scrollIntoView({behavior:'instant'})}
addEventListener('hashchange',route);
$('mo').onclick=()=>$('ml').classList.toggle('mo');
$('ml').onclick=e=>{if(e.target.closest('a'))$('ml').classList.remove('mo')};
let co=1;try{co=+localStorage.getItem('co')||1}catch{}
const setCo=d=>{co=Math.min(1.5,Math.max(.85,co+d));$('bai').style.setProperty('--co',co);try{localStorage.setItem('co',co)}catch{}};setCo(0);
$('be').onclick=()=>setCo(-.1);$('to').onclick=()=>setCo(.1);
$('bai').onclick=async e=>{const k=e.target.dataset?.r;if(!k)return;const r=(await load()).refs[k];if(!r)return;$('ngt').textContent=`[${k}] ${r.t}`;const ok=/^https:/.test(r.u);$('ngu').hidden=!ok;if(ok)$('ngu').href=r.u;$('ng').showModal()};
// Hỏi đáp: tra cứu BM25 trên các đoạn của bài, không dùng máy chủ
const STOP=new Set('la gi cua va co cac nhung nao the duoc cho trong ve khi voi mot nay do tai theo tu den nhu ai bao nhieu hay hoac thi ma bi boi o ra sao'.split(' '));
const fold=s=>s.toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const SYN=[[/\bcand\b/g,'cong an nhan dan'],[/\bllvtnd\b/g,'luc luong vu trang nhan dan'],[/\bbca\b/g,'bo cong an'],[/\bbac ho\b/g,'ho chi minh'],[/\bpctn\b/g,'phong chong tham nhung']];
const tok=s=>{let t=fold(s);for(const[a,b]of SYN)t=t.replace(a,b);const w=t.match(/[a-z0-9]+/g)||[],o=[];w.forEach((x,i)=>{if(!STOP.has(x))o.push(x);if(w[i+1]&&!(STOP.has(x)&&STOP.has(w[i+1])))o.push(x+'_'+w[i+1])});return o};
function index(ds){const df={},D=ds.map(d=>{const f={},t=tok(d);for(const x of t)f[x]=(f[x]||0)+1;for(const x in f)df[x]=(df[x]||0)+1;return{f,n:t.length}}),av=D.reduce((a,d)=>a+d.n,0)/D.length;
 const idf=x=>Math.log(1+(D.length-(df[x]||0)+.5)/((df[x]||0)+.5))*(/^\d{4}$/.test(x)?2.5:x.includes('_')?1.4:1);
 return q=>{const Q=[...new Set(tok(q))],max=Q.reduce((a,x)=>a+idf(x),0)||1;return D.map((d,i)=>({i,s:Q.reduce((a,x)=>{const f=d.f[x]||0;return a+idf(x)*f*2.2/(f+1.2*(.4+.6*d.n/av))},0),c:Q.reduce((a,x)=>a+(d.f[x]?idf(x):0),0)/max})).sort((a,b)=>b.s-a.s)}}
const H=HOI_DAP,hq=index(H.map(h=>h.q+' '+h.q+' '+h.k));let P,pq;
const link=(s,p,b)=>`<a href="${s=='tac-gia'?'tac-gia.html':'#'+s}${b!=null?'--'+b:''}">${s=='tac-gia'?'Xem nhóm tác giả':`Đọc tại trang ${p}`}</a>`;
async function hoi(q){q=q.trim();if(!q)return;const K=$('kq');K.innerHTML=`<h3></h3><p>Đang tra cứu…</p>`;K.firstChild.textContent=q;
 let A;try{A=await load()}catch{K.lastChild.textContent='Không tải được nội dung bài viết. Kiểm tra kết nối mạng rồi hỏi lại.';return}
 if(!P){P=[];for(const s of S){let h='';(A.secs[s.id]||[]).forEach((k,b)=>{if(k.t=='h3')h=k.x;if(k.t=='p')P.push({s:s.id,b,p:k.p,x:k.x,h})})}pq=index(P.map(p=>p.h+' '+p.x))}
 const f=hq(q)[0],yr=q.match(/\b(19|20)\d\d\b/g)||[],r=pq(q).filter(x=>x.c>.32||yr.some(y=>P[x.i].x.includes(y))).slice(0,8),W=new Set(tok(q).filter(x=>!x.includes('_')));
 const mk=t=>t.split(/(\s+)/).map(w=>W.has(fold(w).replace(/[^a-z0-9]/g,''))?`<mark>${esc(w)}</mark>`:esc(w)).join('');
 const cut=t=>{const c=t.replace(/\s*\[[A-Z][^\]]*\]/g,'').split(/(?<=[.?!”]) (?=[A-ZĐÀ-Ỹ“])/);let b=0,m=-1;c.forEach((x,i)=>{const T=new Set(tok(x+' '+(c[i+1]||'')));let n=0;for(const y of new Set(tok(q)))if(T.has(y))n+=y.includes('_')?2:1;if(n>m)m=n,b=i});return c.slice(b,b+2).join(' ')};
 let h=`<h3>${esc(q)}</h3>`;const tot=f.c>.42;
 if(tot)h+=`<p class="tl">${esc(H[f.i].a)}</p><p>${link(H[f.i].s,H[f.i].p)}</p>`;
 else if(!r.length)h+='<p class="tl">Chưa tìm thấy nội dung phù hợp trong bài viết. Hãy thử từ khóa cụ thể hơn, ví dụ tên văn bản, năm hoặc sự kiện.</p>';
 else h+='<p class="tl">Bài viết có các đoạn liên quan nhất sau đây:</p>';
 for(const x of r.slice(0,tot?1:3)){const p=P[x.i];h+=`<p class="tr">${mk(cut(p.x))}<br>${link(p.s,p.p,p.b)}</p>`}
 K.innerHTML=h}
window.hoi=hoi;
$('f').onsubmit=e=>{e.preventDefault();hoi($('cau').value)};
$('goi').innerHTML=[0,5,8,11,12,6].map(i=>`<button type="button">${H[i].q}</button>`).join('');
$('goi').onclick=e=>{if(e.target.tagName=='BUTTON'){$('cau').value=e.target.textContent;hoi(e.target.textContent)}};
{const h=H[1];$('kq').innerHTML=`<h3>${h.q}</h3><p class="tl">${h.a}</p><p>${link(h.s,h.p)}</p>`}
hoatCanh();
route();
}
