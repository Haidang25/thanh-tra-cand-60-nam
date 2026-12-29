// Sách lật: 201 trang trong thư mục sach/, chỉ tải ảnh quanh trang đang xem.
{const $=i=>document.getElementById(i),N=201,TL=1241/1754,S=MUC_LUC;
const src=n=>`sach/${String(n).padStart(3,'0')}.webp`;
let pf,cur=0,W=0,doi=false,dat;
const tuHash=()=>{const m=location.hash.match(/^#tr-(\d+)$/);return m?Math.min(N,Math.max(1,+m[1]))-1:null};
const nap=i=>{for(let k=Math.max(0,i-4);k<=Math.min(N-1,i+7);k++){const m=dat.children[k].firstChild;if(!m.src){m.src=src(k+1);m.onload=()=>m.classList.add('co');m.onerror=()=>m.removeAttribute('src')}}};
// Trang đang mở: bìa đứng riêng, sau đó từng cặp chẵn - lẻ
const mo=i=>!doi||i==0?[i]:[i-(i%2?0:1),i-(i%2?0:1)+1].filter(x=>x<N);
function bao(i){cur=i;const t=mo(i),a=t[0]+1,b=t.at(-1)+1;$('keo').value=a==1?1:b;$('keo').style.setProperty('--k',(b-1)/(N-1)*100+'%');
 if(document.activeElement!=$('so'))$('so').value=a==b?a:a+'–'+b;
 $('truoc').disabled=i<=0;$('sau').disabled=t.at(-1)>=N-1;$('dat').classList.toggle('bia1',doi&&i==0);
 const m=S.filter(s=>s.p<=b).at(-1)||S[0];$('chu').href='./#'+m.id;$('chu').title=m.title;
 for(const e of $('mls').querySelectorAll('button'))e.classList.toggle('on',e.dataset.id==m.id);
 history.replaceState(null,'','#tr-'+a)}
function dung(){const k=$('sk'),cw=k.clientWidth,ch=k.clientHeight-20,rong=cw>=760&&cw>ch*1.05;
 const w=Math.floor(rong?Math.min((cw-130)/2,ch*TL):Math.min(cw-20,ch*TL)),h=Math.floor(w/TL);
 if(pf&&w==W&&rong==doi)return;W=w;doi=rong;
 const i=cur;if(pf)pf.destroy();
 $('dat').innerHTML='';$('dat').style.width=(rong?2*w:w)+'px';$('dat').style.height=h+'px';
 const goc=document.createElement('div');$('dat').append(goc);
 goc.innerHTML=Array.from({length:N},(_,n)=>`<div class="to"${n==0||n==N-1?' data-density="hard"':''}><img alt="Trang ${n+1}" draggable="false"><b>${n+1}</b></div>`).join('');
 dat={children:[...goc.children]};
 pf=new St.PageFlip(goc,{width:w,height:h,size:'fixed',usePortrait:!rong,showCover:true,startPage:i,flippingTime:matchMedia('(prefers-reduced-motion:reduce)').matches?1:850,maxShadowOpacity:.45,mobileScrollSupport:false,autoSize:false,swipeDistance:20});
 pf.loadFromHTML(goc.querySelectorAll('.to'));
 pf.on('flip',e=>{nap(e.data);bao(e.data)});
 nap(i);bao(i)}
const den=n=>{const i=Math.min(N,Math.max(1,n))-1;nap(i);const d=mo(i)[0];if(mo(cur).includes(i))return;
 if(Math.abs(d-cur)>60||pf.getState()!='read'){pf.turnToPage(d);bao(d)}else pf.flip(d)};
const lui=()=>{nap(Math.max(0,cur-2));pf.flipPrev()},toi=()=>{nap(Math.min(N-1,cur+2));pf.flipNext()};
cur=tuHash()??0;dung();
let h;new ResizeObserver(()=>{clearTimeout(h);h=setTimeout(dung,150)}).observe($('sk'));
addEventListener('hashchange',()=>{const i=tuHash();if(i!=null)den(i+1)});
$('truoc').onclick=lui;$('sau').onclick=toi;
$('keo').oninput=e=>{$('so').value=e.target.value;e.target.style.setProperty('--k',(e.target.value-1)/(N-1)*100+'%')};$('keo').onchange=e=>den(+e.target.value);
$('so').onfocus=e=>e.target.select();$('den').onsubmit=e=>{e.preventDefault();const n=parseInt($('so').value);$('so').blur();if(n)den(n);bao(cur)};
$('so').onblur=()=>setTimeout(()=>bao(cur));
addEventListener('keydown',e=>{if($('to2').open||e.target.tagName=='INPUT')return;if(e.key=='ArrowRight'||e.key=='PageDown')toi();if(e.key=='ArrowLeft'||e.key=='PageUp')lui()});
$('mls').innerHTML=S.filter(s=>s.p).map(s=>`<button type="button" data-id="${s.id}" data-p="${s.p}"><span>${s.n?s.n+'. ':''}${s.title}</span><small>${s.p}</small></button>`).join('');
const ml=v=>{$('mls').hidden=!v;if(v)$('mls').querySelector('.on')?.scrollIntoView({block:'center'})};
$('mucl').onclick=e=>{e.stopPropagation();ml($('mls').hidden)};addEventListener('click',e=>{if(!$('mls').contains(e.target))ml(false)});
$('mls').onclick=e=>{const b=e.target.closest('button');if(b){den(+b.dataset.p);ml(false)}};
$('phong').onclick=()=>{$('cuon').innerHTML=mo(cur).map(i=>`<img src="${src(i+1)}" alt="Trang ${i+1}" draggable="false">`).join('');$('to2').showModal();$('cuon').scrollTo(0,0)};
$('dong').onclick=()=>$('to2').close();
{let k;const c=$('cuon');c.onpointerdown=e=>{if(e.pointerType=='mouse'){k=[e.clientX+c.scrollLeft,e.clientY+c.scrollTop];c.setPointerCapture(e.pointerId)}};c.onpointermove=e=>{if(k)c.scrollTo(k[0]-e.clientX,k[1]-e.clientY)};c.onpointerup=c.onpointercancel=()=>k=null}
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('sach').requestFullscreen();
window.sach={get pf(){return pf},get cur(){return cur}}}
