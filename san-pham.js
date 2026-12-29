// Sách lật: 201 trang trong thư mục sach/, chỉ tải ảnh quanh trang đang xem.
{const $=i=>document.getElementById(i),N=201,TL=1241/1754,S=MUC_LUC;
const src=n=>`sach/${String(n).padStart(3,'0')}.webp`;
let pf,cur=0,W=0,doi=false,dat,tron=false;
const tuHash=()=>{const m=location.hash.match(/^#tr-(\d+)$/);return m?Math.min(N,Math.max(1,+m[1]))-1:null};
const nap=i=>{for(let k=Math.max(0,i-4);k<=Math.min(N-1,i+7);k++){const m=dat.children[k].firstChild;if(!m.src){m.src=src(k+1);m.onload=()=>m.classList.add('co');m.onerror=()=>m.removeAttribute('src')}}};
// Trang đang mở: bìa đứng riêng, sau đó từng cặp chẵn - lẻ
const mo=i=>!doi||i==0?[i]:[i-(i%2?0:1),i-(i%2?0:1)+1].filter(x=>x<N);
function bao(i){cur=i;const t=mo(i),a=t[0]+1,b=t.at(-1)+1;$('keo').value=a==1?1:b;$('keo').style.setProperty('--k',(b-1)/(N-1)*100+'%');
 if(document.activeElement!=$('so'))$('so').value=a==b?a:a+'–'+b;
 $('truoc').disabled=i<=0;$('sau').disabled=t.at(-1)>=N-1;bia(doi&&i==0);
 const m=S.filter(s=>s.p<=b).at(-1)||S[0];$('chu').href='./#'+m.id;$('chu').title=m.title;
 for(const e of $('mls').querySelectorAll('button'))e.classList.toggle('on',e.dataset.id==m.id);
 history.replaceState(null,'','#tr-'+a)}
// Bìa đóng: thu bìa cho vừa khung rồi đưa ra giữa; khi mở sách thì trở về cỡ đọc
function bia(v){const d=$('dat'),c=$('cs');d.classList.toggle('bia1',v);c.classList.toggle('dong1',v);d.style.setProperty('--thu',v?Math.min(1,(c.clientHeight-24)/d.offsetHeight):1);if(v)c.scrollTop=0}
// Mặc định trang rộng hết khung, cuộn dọc để đọc; "Xem trọn trang" thì vừa chiều cao
function dung(){const k=$('cs'),cw=k.clientWidth,ch=k.clientHeight-20,rong=cw>=1000||(tron&&cw>=760&&cw>ch*1.05),le=cw>860?140:cw>640?116:0;
 const max=rong?Math.min((cw-le)/2,860):Math.min(cw-le,900),w=Math.floor(tron?Math.min(max,ch*TL):max),h=Math.floor(w/TL);
 if(pf&&w==W&&rong==doi){bia(doi&&cur==0);return}W=w;doi=rong;
 const i=cur;if(pf)pf.destroy();
 $('dat').innerHTML='';$('dat').style.width=(rong?2*w:w)+'px';$('dat').style.height=h+'px';
 const goc=document.createElement('div');$('dat').append(goc);
 goc.innerHTML=Array.from({length:N},(_,n)=>`<div class="to"${n==0||n==N-1?' data-density="hard"':''}><img alt="Trang ${n+1}" draggable="false"><b>${n+1}</b></div>`).join('');
 dat={children:[...goc.children]};
 pf=new St.PageFlip(goc,{width:w,height:h,size:'fixed',usePortrait:!rong,showCover:true,startPage:i,flippingTime:matchMedia('(prefers-reduced-motion:reduce)').matches?1:850,maxShadowOpacity:.45,mobileScrollSupport:true,disableFlipByClick:true,useMouseEvents:matchMedia('(pointer:fine)').matches,autoSize:false,swipeDistance:20});
 pf.loadFromHTML(goc.querySelectorAll('.to'));
 pf.on('flip',e=>{nap(e.data);bao(e.data);$('cs').scrollTop=0});
 pf.on('changeState',e=>{if(e.data=='flipping'&&cur==0)bia(false)});
 nap(i);bao(i)}
const den=n=>{const i=Math.min(N,Math.max(1,n))-1;nap(i);const d=mo(i)[0];if(mo(cur).includes(i))return;
 if(Math.abs(d-cur)>60||pf.getState()!='read'){pf.turnToPage(d);bao(d);$('cs').scrollTop=0}else pf.flip(d)};
$('cs').onclick=()=>{if($('cs').classList.contains('dong1'))toi()};
// Vuốt ngang để lật, vuốt dọc để cuộn
{let q;const c=$('cs');c.addEventListener('touchstart',e=>q=e.touches.length==1?[e.touches[0].clientX,e.touches[0].clientY]:null,{passive:true});
c.addEventListener('touchend',e=>{if(!q)return;const t=e.changedTouches[0],x=t.clientX-q[0],y=t.clientY-q[1];q=null;if(Math.abs(x)>45&&Math.abs(x)>1.5*Math.abs(y)&&(window.visualViewport?.scale||1)<1.05)x<0?toi():lui()})}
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
const datTron=v=>{tron=v;$('vua').classList.toggle('on',v);const t=v?'Xem cỡ lớn':'Xem trọn trang';$('vua').title=t;$('vua').setAttribute('aria-label',t);dung();$('cs').scrollTop=0};
$('vua').onclick=()=>datTron(!tron);
// Điện thoại: xoay ngang để trang rộng hết màn hình; iPhone không cho tự xoay nên hiện lời nhắc
$('ngang').onclick=async()=>{try{await $('sach').requestFullscreen();await screen.orientation.lock('landscape')}catch{$('nhan').textContent='Xoay ngang điện thoại (tắt khóa xoay màn hình) để chữ to gấp đôi.';$('nhan').hidden=false;setTimeout(()=>$('nhan').hidden=true,5000)}};
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('sach').requestFullscreen();
window.sach={get pf(){return pf},get cur(){return cur}}}
