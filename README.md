# Tìm hiểu 60 năm Ngày truyền thống lực lượng Thanh tra CAND

Website giới thiệu bài dự thi của nhóm Thanh Liêm, lớp B2VB2K4, Học viện Kỹ thuật và Công nghệ an ninh. Đây không phải trang thông tin chính thức của Bộ Công an.

Web tĩnh, không cần cài đặt: mở `index.html` hoặc bật GitHub Pages từ nhánh `master`.

- `bai-viet.js`: toàn văn bài viết
- `hoi-dap.js`: câu hỏi soạn sẵn
- `hoat-canh.js`: trình chiếu lực lượng, lời giới thiệu và hiệu ứng nhóm tác giả
- `cau-hinh.js`: danh sách video

## Các trang riêng

- `san-pham.html`: sách ngang 201 trang (`san-pham.js`), dàn từ `bai-viet.js` và `danh-muc.js`, giữ số trang bản in. Mở thẳng một trang bằng `san-pham.html#tr-45`. Ảnh bản in nằm trong `sach/`; trang 200 đã che số điện thoại.
- `gop-y.html`: form góp ý; nơi nhận khai báo ở `gopY` trong `cau-hinh.js`.
- `trac-nghiem.html`: thi trắc nghiệm (`thi.js`); câu hỏi trong `trac-nghiem.js`, phương án đầu tiên là đáp án đúng.
- `tac-gia.html`: nhóm tác giả (`tac-gia.js`, lời giới thiệu trong `hoat-canh.js`).
- `chung.js`: menu "Thêm" trên điện thoại và nút nhạc (danh sách `nhac` trong `cau-hinh.js`). `img/thumbnail.jpg`: ảnh hiện khi chia sẻ liên kết.
- Khi sửa css/js, tăng số `?v=` trong tất cả các tệp html.

## Nhạc nền, bảng xếp hạng và góp ý

- `nhac.mp3`: nhạc nền hòa tấu soạn riêng cho website, dựng bằng bộ tiếng FluidR3 GM (giấy phép MIT). Muốn đổi bài thì thay tệp này.
- `may-chu/`: mã Google Apps Script cho bảng xếp hạng trắc nghiệm và hộp góp ý, cách cài ở `may-chu/HUONG-DAN.md`. Cài xong, điền địa chỉ vào `mayChu` trong `cau-hinh.js`.
