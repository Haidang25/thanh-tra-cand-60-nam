// Máy chủ nhỏ cho website bài dự thi: bảng xếp hạng trắc nghiệm và nhận góp ý.
// Chạy trong Google Trang tính của nhóm (Tiện ích mở rộng > Apps Script). Cách cài: xem HUONG-DAN.md.
const SO_CAU = 20, PHUT = 15, HIEN = 20, GIO = 'Asia/Ho_Chi_Minh';
const COT = {
  'Ket qua thi': ['Thời gian', 'Họ và tên', 'Đơn vị', 'Điểm', 'Số giây'],
  'Gop y': ['Thời gian', 'Họ và tên', 'Đơn vị', 'Góp ý về', 'Nội dung']
};

function trangTinh(ten) {
  const f = SpreadsheetApp.getActiveSpreadsheet();
  let s = f.getSheetByName(ten);
  if (!s) { s = f.insertSheet(ten); s.appendRow(COT[ten]); s.setFrozenRows(1); }
  return s;
}
// Bỏ khoảng trắng thừa, giới hạn độ dài, chặn công thức
function chu(x, dai) {
  const s = String(x == null ? '' : x).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, dai);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function tra(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function dauKy(luc) {
  const n = Utilities.formatDate(luc, GIO, 'yyyy-MM-dd').split('-').map(Number), g = 7 * 36e5;
  const ngay = Date.UTC(n[0], n[1] - 1, n[2]) - g, thu = (new Date(ngay + g).getUTCDay() + 6) % 7;
  return { ngay: ngay, tuan: ngay - thu * 864e5, thang: Date.UTC(n[0], n[1] - 1, 1) - g };
}
const khoa = r => (r.ten + '|' + r.donVi).toLowerCase().replace(/\s+/g, ' ');
// Mỗi người giữ một kết quả tốt nhất trong kỳ: điểm cao hơn xếp trước, cùng điểm thì nhanh hơn xếp trước
function xepHang(ds) {
  const m = {};
  ds.forEach(r => { const k = khoa(r), c = m[k]; if (!c || r.diem > c.diem || (r.diem == c.diem && r.giay < c.giay)) m[k] = r; });
  return Object.keys(m).map(k => m[k]).sort((a, b) => b.diem - a.diem || a.giay - b.giay || a.luc - b.luc);
}
function bangXepHang() {
  const s = trangTinh('Ket qua thi'), n = s.getLastRow() - 1, d = dauKy(new Date()), tu = Math.min(d.tuan, d.thang), o = {};
  const ds = n < 1 ? [] : s.getRange(2, 1, n, 5).getValues()
    .map(r => ({ luc: +new Date(r[0]), ten: String(r[1]), donVi: String(r[2]), diem: +r[3], giay: +r[4] })).filter(r => r.luc >= tu);
  ['ngay', 'tuan', 'thang'].forEach(k => { o[k] = xepHang(ds.filter(r => r.luc >= d[k])); });
  return o;
}
function gon(o) {
  const r = { ok: true };
  ['ngay', 'tuan', 'thang'].forEach(k => { r[k] = o[k].slice(0, HIEN).map(x => ({ ten: x.ten, donVi: x.donVi, diem: x.diem, giay: x.giay })); });
  return r;
}

function doGet() {
  const c = CacheService.getScriptCache(), co = c.get('bxh');
  if (co) return tra(JSON.parse(co));
  const r = gon(bangXepHang());
  c.put('bxh', JSON.stringify(r), 20);
  return tra(r);
}
function doPost(e) {
  const khoaGhi = LockService.getScriptLock();
  try {
    khoaGhi.waitLock(15000);
    const d = JSON.parse(e.postData.contents);
    if (d.viec == 'gopY') {
      const nd = chu(d.noiDung, 3000);
      if (nd.length < 5) return tra({ ok: false, loi: 'noi dung' });
      trangTinh('Gop y').appendRow([new Date(), chu(d.ten, 80), chu(d.donVi, 120), chu(d.loai, 40), nd]);
      return tra({ ok: true });
    }
    if (d.viec == 'thi') {
      const ten = chu(d.ten, 60), donVi = chu(d.donVi, 80), diem = d.diem, giay = d.giay;
      if (ten.length < 2 || donVi.length < 2 || !Number.isInteger(diem) || diem < 0 || diem > SO_CAU || !Number.isInteger(giay) || giay < 10 || giay > PHUT * 60 + 5)
        return tra({ ok: false, loi: 'du lieu' });
      trangTinh('Ket qua thi').appendRow([new Date(), ten, donVi, diem, giay]);
      SpreadsheetApp.flush();
      const o = bangXepHang(), r = gon(o), k = khoa({ ten: ten.replace(/^'/, ''), donVi: donVi.replace(/^'/, '') });
      CacheService.getScriptCache().put('bxh', JSON.stringify(r), 20);
      r.hang = {};
      ['ngay', 'tuan', 'thang'].forEach(x => { r.hang[x] = o[x].findIndex(y => khoa(y) == k) + 1; });
      return tra(r);
    }
    return tra({ ok: false, loi: 'viec' });
  } catch (x) {
    return tra({ ok: false, loi: 'may chu' });
  } finally { khoaGhi.releaseLock(); }
}
