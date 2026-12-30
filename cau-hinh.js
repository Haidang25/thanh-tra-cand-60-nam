// Cấu hình video. "ma" là mã YouTube (11 ký tự) hoặc đường dẫn tệp .mp4; "maDoc" là bản dọc cho điện thoại (nếu có).
window.CAU_HINH = {
  phimLucLuong: [
    { ma: "mcye0cp_Oxw", ten: "Thanh tra Bộ Công an phát huy niềm vinh dự, tự hào “Anh hùng lực lượng vũ trang nhân dân”", nguon: "ANTV – Truyền hình Công an Nhân dân, tháng 12/2025" }
  ],
  videoTacGia: "",
  // Nhạc nền, tệp .mp3 trong kho. Muốn đổi bài: thay tệp này. Để "" thì ẩn nút nhạc.
  nhacNen: "nhac.mp3",
  // Địa chỉ máy chủ Google Apps Script (dạng https://script.google.com/macros/s/.../exec), mã ở may-chu/ma.gs.
  // Dùng cho bảng xếp hạng trắc nghiệm và nhận góp ý. Để "" thì bảng xếp hạng chỉ hiện kết quả trên máy người xem.
  mayChu: "https://script.google.com/macros/s/AKfycbzOD2tJzkZ3ejX_mniRi0gWzU9-MQwh4aqPs8sQfCKizq0O4CQecGLaBicdyqk-ez4s/exec",
  // Nơi nhận góp ý. Google Form: { url: ".../formResponse", ten: "entry.1", donVi: "entry.2", loai: "entry.3", noiDung: "entry.4" }
  // FormSubmit: { formsubmit: "mã do FormSubmit cấp" }. Để null thì form báo chưa mở nhận.
  gopY: null
};
