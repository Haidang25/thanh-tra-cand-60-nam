{const id=(window.CAU_HINH||{}).videoTacGia,v=document.querySelector('.video');
if(id){v.hidden=false;const e=document.createElement(/\.(mp4|webm)$/i.test(id)?'video':'iframe');
 if(e.tagName=='VIDEO'){e.controls=true;e.preload='metadata';e.src=id}else{e.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id);e.title='Video giới thiệu nhóm tác giả';e.allowFullscreen=true}v.append(e)}
const t=document.getElementById('tg');t.innerHTML=tacGia();luot(t)}
