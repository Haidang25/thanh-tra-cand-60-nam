// Gửi góp ý tới nơi nhận khai báo trong cau-hinh.js (Google Form hoặc FormSubmit).
{const f=document.getElementById('gy'),L=document.getElementById('loi'),H=window.CAU_HINH||{},C=H.gopY||(H.mayChu?{may:H.mayChu}:null),nut=f.querySelector('button');
f.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));L.textContent='';if(d.web)return;
 if(d.noiDung.trim().length<5){L.textContent='Bạn hãy viết nội dung góp ý trước khi gửi.';f.noiDung.focus();return}
 if(!C){L.textContent='Form chưa mở nhận góp ý, nội dung của bạn chưa được gửi. Bạn quay lại sau nhé.';return}
 nut.disabled=true;nut.textContent='Đang gửi…';
 try{if(C.may){const r=await fetch(C.may,{method:'POST',body:JSON.stringify({viec:'gopY',ten:d.ten,donVi:d.donVi,loai:d.loai,noiDung:d.noiDung})});if(!(await r.json()).ok)throw 0}
  else if(C.url){const b=new URLSearchParams();for(const k of['ten','donVi','loai','noiDung'])b.append(C[k],d[k]);await fetch(C.url,{method:'POST',mode:'no-cors',body:b})}
  else{const r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(C.formsubmit),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:'Góp ý website 60 năm Thanh tra CAND','Họ và tên':d.ten,'Đơn vị':d.donVi,'Góp ý về':d.loai,'Nội dung':d.noiDung})}),j=await r.json();if(!r.ok||String(j.success)!='true')throw 0}
  f.innerHTML='<h2>Cảm ơn bạn đã góp ý</h2><p>Nhóm Thanh Liêm đã nhận được ý kiến của bạn.</p><p><a class="b" href="./">Về trang chủ</a></p>'}
 catch{L.textContent='Chưa gửi được. Kiểm tra kết nối mạng rồi bấm gửi lại.';nut.disabled=false;nut.textContent='Gửi góp ý'}}}
