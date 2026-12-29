// Thi trắc nghiệm: chạy hoàn toàn trên máy người xem, không gửi kết quả đi đâu.
{const T=TRAC_NGHIEM,G=document.getElementById('tn'),SO=20,PHUT=15;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tron=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const tot=v=>{try{if(v!=null)localStorage.setItem('diemThi',v);return+localStorage.getItem('diemThi')||0}catch{return 0}};
let de,vt,che,het,dh;
const nguon=q=>`<p class="ng"><a href="san-pham.html#tr-${q.p}">Xem trang ${q.p} trong sách</a><a href="./#${q.s}">Đọc mục liên quan</a></p>`;
const dongHo=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
function dau(){clearInterval(dh);const d=tot();G.innerHTML=`<p class="dan">Câu hỏi được soạn từ nội dung bài dự thi. Mỗi đáp án đều có giải thích và số trang để tra lại.</p>
<div class="chon"><button type="button" data-c="thi"><b>Thi thử</b><span>${SO} câu ngẫu nhiên trong ${PHUT} phút. Chấm điểm và xem đáp án khi nộp bài.</span><i>Bắt đầu thi</i></button>
<button type="button" data-c="luyen"><b>Luyện tập</b><span>Đủ ${T.length} câu, không giới hạn thời gian. Biết đúng sai ngay sau khi chọn.</span><i>Bắt đầu luyện tập</i></button></div>
${d?`<p class="kl">Kết quả thi thử cao nhất trên máy này: <b>${d}/${SO}</b></p>`:''}`}
function batDau(c){che=c;vt=0;de=tron(T).slice(0,c=='thi'?SO:T.length).map(q=>({q,d:tron([0,1,2,3]),c:null}));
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
 if(!L&&d>tot())tot(d);
 G.innerHTML=`<div class="kqt"><p>${L?'Kết quả luyện tập':'Kết quả thi thử'}</p><strong>${d}<small>/${m}</small></strong><p>${!m?'Bạn chưa trả lời câu nào.':t>=.9?'Xuất sắc. Bạn nắm rất chắc nội dung bài dự thi.':t>=.7?'Khá tốt. Xem lại các câu sai bên dưới để nắm chắc hơn.':t>=.5?'Bạn đã nắm được những nét chính. Hãy đọc lại các trang được gợi ý.':'Hãy đọc lại các trang được gợi ý bên dưới rồi thử lại.'}</p>
<div class="di"><button type="button" class="b vang" data-c="${che}">Làm lại</button><button type="button" class="b" data-v="1">Chọn chế độ khác</button></div></div>
${m?`<h2 class="xl">Xem lại bài làm</h2>`:''}${ds.map((x,i)=>`<div class="the lai ${x.c===0?'d':'s'}"><h3>${i+1}. ${esc(x.q.q)}</h3>${x.c===0?'':`<p class="s0">${x.c==null?'Bạn chưa trả lời':'Bạn chọn: '+esc(x.q.d[x.c])}</p>`}<p class="d0">Đáp án: ${esc(x.q.d[0])}</p><p>${esc(x.q.g)}</p>${nguon(x.q)}</div>`).join('')}`;cuon()}
G.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.c)return batDau(D.c);if(D.v)return dau(),cuon();if(D.n)return xinNop();
 hoiNop=false;
 if(D.k!=null){de[vt].c=+D.k;cau();return G.querySelector(che=='luyen'?'.di .vang':`[data-k="${D.k}"]`)?.focus({preventScroll:true})}
 if(D.d)vt+=+D.d;else if(D.i)vt=+D.i;else return;cau();if(G.getBoundingClientRect().top<0)cuon()};
dau()}
