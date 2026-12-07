/** Code.gs - Sistem Pendaftaran UMKM Event Kampus */
const SHEET_ID = '1X_ML9zL1tt5VyuR6J88it2MtgHX5cigBQghi7vUWf3I';
const TZ = 'Asia/Jakarta';
const SH = { REG: 'Pendaftaran', ADM: 'Admin', PAY: 'Pembayaran', EVT: 'Event', STD: 'Stand', LOG: 'Riwayat Aktivitas' };
const ST = { WAIT_PAY: 'Menunggu Verifikasi Pembayaran', WAIT_DEC: 'Menunggu Keputusan Admin', PAY_REJ: 'Pembayaran Ditolak', OK: 'Disetujui', REJ: 'Ditolak' };
const HEAD = {
  'Pendaftaran': ['ID', 'Waktu', 'Nama Pemilik', 'Nama UMKM', 'Jenis Usaha', 'Deskripsi', 'Penanggung Jawab', 'WhatsApp', 'Email', 'Fasilitas', 'Status Pembayaran', 'Status Pendaftaran', 'Nomor Stand', 'Catatan Admin', 'Diperbarui'],
  'Admin': ['Email', 'Nama', 'Password Hash', 'Salt', 'Aktif'],
  'Pembayaran': ['ID Pembayaran', 'ID Pendaftaran', 'Waktu', 'File ID', 'Nama File', 'Status', 'Alasan', 'Diverifikasi Oleh', 'Waktu Verifikasi'],
  'Event': ['Kunci', 'Nilai'],
  'Stand': ['Nomor Stand', 'ID Pendaftaran', 'Nama UMKM', 'Waktu', 'Ditetapkan Oleh'],
  'Riwayat Aktivitas': ['Waktu', 'Pelaku', 'ID Pendaftaran', 'Aksi', 'Detail']
};
const EVENT_DEFAULT = {
  nama: 'Campus Expo UMKM 2027',
  deskripsi: 'Bazar UMKM tahunan kampus yang mempertemukan pelaku usaha dengan ribuan mahasiswa dan masyarakat sekitar.',
  tanggal: 'Sabtu, 20 Februari 2027',
  jam: '08.00 - 17.00 WIB',
  lokasi: 'Lapangan Utama Kampus (ubah di dashboard)',
  rundown: '07.00 - Registrasi ulang & penataan stand\n08.00 - Pembukaan acara\n10.00 - Talkshow kewirausahaan\n12.00 - Ishoma\n13.00 - Lomba & hiburan\n16.30 - Penutupan & pengumuman\n17.00 - Pembongkaran stand',
  persiapan: 'Bawa meja & kursi sendiri jika tidak memesan fasilitas\nSiapkan banner/identitas usaha\nBawa kabel roll dan lampu jika perlu\nDatang maksimal pukul 07.00 untuk penataan',
  peraturan: 'Wajib menjaga kebersihan area stand\nDilarang pindah/menukar nomor stand\nDilarang menjual barang ilegal atau berbahaya\nPatuhi arahan panitia selama acara\nStand tidak boleh ditinggalkan kosong saat acara berlangsung',
  biaya: '500000',
  bank: 'BCA',
  norek: '1234567890',
  atasnama: 'Panitia Campus Expo',
  catatanBayar: 'Transfer tepat Rp500.000 lalu unggah bukti transfer yang jelas.',
  fasilitas: 'Meja, Kursi, Listrik, Tenda',
  kontak: 'Panitia: 0812-0000-0000'
};
const EVENT_KEYS = Object.keys(EVENT_DEFAULT);

/* ===================== SETUP (jalankan sekali) ===================== */
function setup() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const props = PropertiesService.getScriptProperties();
  props.setProperty('SS_ID', ss.getId());
  Object.keys(HEAD).forEach(n => {
    const sh = ss.getSheetByName(n) || ss.insertSheet(n);
    sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).setNumberFormat('@');
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, HEAD[n].length).setValues([HEAD[n]]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
  });
  const ev = ss.getSheetByName(SH.EVT);
  if (ev.getLastRow() <= 1) ev.getRange(2, 1, EVENT_KEYS.length, 2).setValues(EVENT_KEYS.map(k => [k, EVENT_DEFAULT[k]]));
  if (!props.getProperty('FOLDER_ID')) {
    const f = DriveApp.createFolder('Bukti Pembayaran UMKM (PRIVAT)');
    f.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
    props.setProperty('FOLDER_ID', f.getId());
  }
  Logger.log('Setup selesai. Lanjut jalankan tambahAdmin().');
}

/* Isi 3 nilai di bawah, jalankan sekali, lalu KOSONGKAN lagi passwordnya. */
function tambahAdmin() {
  const EMAIL = 'admin@gmail.com', PASSWORD = 'iniadmin123', NAMA = 'Admin Panitia';
  if (PASSWORD.length < 8) throw new Error('Password minimal 8 karakter.');
  const salt = Utilities.getUuid();
  const exist = rows_(SH.ADM).find(r => String(r.Email).toLowerCase() === EMAIL.toLowerCase());
  const obj = { 'Email': EMAIL.toLowerCase(), 'Nama': NAMA, 'Password Hash': hash_(PASSWORD, salt), 'Salt': salt, 'Aktif': 'YA' };
  if (exist) update_(SH.ADM, exist._row, obj); else append_(SH.ADM, obj);
  Logger.log('Admin tersimpan: ' + EMAIL + '. Hapus password dari kode ini sekarang.');
}

/* ===================== HELPERS ===================== */
function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function sheet_(n) { return SpreadsheetApp.openById(prop_('SS_ID')).getSheetByName(n); }
function now_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'); }
function rows_(name) {
  const v = sheet_(name).getDataRange().getValues();
  const h = v[0];
  return v.slice(1).map((r, i) => { const o = { _row: i + 2 }; h.forEach((k, j) => o[k] = r[j] instanceof Date ? Utilities.formatDate(r[j], TZ, 'yyyy-MM-dd HH:mm:ss') : String(r[j])); return o; })
    .filter(o => h.some(k => o[k] !== ''));
}
function headers_(sh) { return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0]; }
function append_(name, obj) { const sh = sheet_(name); sh.appendRow(headers_(sh).map(k => obj[k] === undefined ? '' : String(obj[k]))); }
function update_(name, row, obj) {
  const sh = sheet_(name), h = headers_(sh);
  Object.keys(obj).forEach(k => { const c = h.indexOf(k); if (c > -1) sh.getRange(row, c + 1).setNumberFormat('@').setValue(String(obj[k])); });
}
function clean_(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().replace(/^[=+\-@\s]+/, '').slice(0, max || 200); }
function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function hash_(pw, salt) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + pw, Utilities.Charset.UTF_8).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}
function withLock_(fn) {
  const l = LockService.getScriptLock();
  l.waitLock(25000);
  try { return fn(); } finally { l.releaseLock(); }
}
function run_(fn) { try { return { ok: true, data: fn() }; } catch (e) { return { ok: false, msg: String(e.message || e) }; } }
function eventMap_() { const m = {}; rows_(SH.EVT).forEach(r => m[r.Kunci] = r.Nilai); return m; }
function log_(pelaku, id, aksi, detail) { append_(SH.LOG, { 'Waktu': now_(), 'Pelaku': pelaku, 'ID Pendaftaran': id, 'Aksi': aksi, 'Detail': detail || '' }); }
function findReg_(id) { return rows_(SH.REG).find(r => r.ID === String(id)); }
function normWa_(s) {
  let d = String(s || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1); else if (d.startsWith('8')) d = '62' + d;
  return /^628\d{8,12}$/.test(d) ? d : '';
}

/* ===================== WEB APP ===================== */
function doGet(e) {
  const admin = e && e.parameter && String(e.parameter.page).toLowerCase() === 'admin';
  return HtmlService.createTemplateFromFile(admin ? 'Admin' : 'Index').evaluate()
    .setTitle(admin ? 'Dashboard Admin UMKM' : 'Pendaftaran UMKM Event Kampus')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function include(f) { return HtmlService.createHtmlOutputFromFile(f).getContent(); }

/* ===================== API PUBLIK ===================== */
function api_info() { return run_(() => eventMap_()); }
function api_register(d) { return run_(() => register_(d)); }
function api_status(id, email) { return run_(() => status_(id, email)); }
function api_reupload(id, email, file) { return run_(() => reupload_(id, email, file)); }

function saveProof_(f, regId) {
  if (!f || !f.data) throw new Error('Bukti pembayaran wajib diunggah.');
  const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'application/pdf': 'pdf' }[f.type];
  if (!ext) throw new Error('Format bukti harus JPG, PNG, atau PDF.');
  const b = Utilities.base64Decode(f.data);
  if (b.length > 5 * 1024 * 1024) throw new Error('Ukuran file maksimal 5 MB.');
  const m = [b[0] & 255, b[1] & 255];
  const okMagic = (ext === 'jpg' && m[0] === 0xFF && m[1] === 0xD8) || (ext === 'png' && m[0] === 0x89 && m[1] === 0x50) || (ext === 'pdf' && m[0] === 0x25 && m[1] === 0x50);
  if (!okMagic) throw new Error('Isi file tidak sesuai formatnya.');
  const file = DriveApp.getFolderById(prop_('FOLDER_ID')).createFile(Utilities.newBlob(b, f.type, regId + '_' + Date.now() + '.' + ext));
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return { id: file.getId(), name: file.getName() };
}

function register_(d) {
  d = d || {};
  if (d.website) throw new Error('Permintaan ditolak.');
  const c = {
    pemilik: clean_(d.pemilik, 100), umkm: clean_(d.umkm, 100), jenis: clean_(d.jenis, 50),
    deskripsi: clean_(d.deskripsi, 1000), pj: clean_(d.pj, 100), wa: normWa_(d.wa),
    email: String(d.email || '').trim().toLowerCase().slice(0, 120),
    fasilitas: (Array.isArray(d.fasilitas) ? d.fasilitas : []).map(x => clean_(x, 40)).filter(Boolean).join(', ')
  };
  if (!c.pemilik || !c.umkm || !c.jenis || !c.deskripsi || !c.pj) throw new Error('Semua kolom wajib diisi.');
  if (!c.wa) throw new Error('Nomor WhatsApp tidak valid (contoh: 081234567890).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email)) throw new Error('Email tidak valid.');
  const cache = CacheService.getScriptCache(), rk = 'reg_' + c.email, cnt = Number(cache.get(rk) || 0);
  if (cnt >= 3) throw new Error('Terlalu banyak percobaan. Coba lagi nanti.');
  cache.put(rk, String(cnt + 1), 3600);

  const id = withLock_(() => {
    const dup = rows_(SH.REG).some(r => r.Email.toLowerCase() === c.email && r['Nama UMKM'].toLowerCase() === c.umkm.toLowerCase() && r['Status Pendaftaran'] !== ST.REJ);
    if (dup) throw new Error('UMKM ini sudah terdaftar dengan email tersebut. Gunakan menu Cek Status.');
    let rid; const ex = rows_(SH.REG).map(r => r.ID);
    do { rid = 'UMKM-' + Utilities.getUuid().replace(/-/g, '').slice(0, 6).toUpperCase(); } while (ex.indexOf(rid) > -1);
    const f = saveProof_(d.proof, rid);
    append_(SH.REG, { 'ID': rid, 'Waktu': now_(), 'Nama Pemilik': c.pemilik, 'Nama UMKM': c.umkm, 'Jenis Usaha': c.jenis, 'Deskripsi': c.deskripsi, 'Penanggung Jawab': c.pj, 'WhatsApp': c.wa, 'Email': c.email, 'Fasilitas': c.fasilitas, 'Status Pembayaran': 'Menunggu', 'Status Pendaftaran': ST.WAIT_PAY, 'Nomor Stand': '', 'Catatan Admin': '', 'Diperbarui': now_() });
    append_(SH.PAY, { 'ID Pembayaran': 'PAY-' + Utilities.getUuid().slice(0, 8).toUpperCase(), 'ID Pendaftaran': rid, 'Waktu': now_(), 'File ID': f.id, 'Nama File': f.name, 'Status': 'Menunggu' });
    log_('UMKM', rid, 'Pendaftaran Baru', c.umkm);
    return rid;
  });
  mail_(c.email, 'Pendaftaran diterima - ' + c.umkm, 'Pendaftaran Diterima Sistem',
    '<p>Halo <b>' + esc_(c.pemilik) + '</b>,</p><p>Pendaftaran <b>' + esc_(c.umkm) + '</b> sudah kami terima. Pembayaran Anda sedang menunggu verifikasi admin.</p>' +
    '<div style="background:#eef2ff;border-radius:12px;padding:16px;text-align:center"><div style="font-size:12px;color:#64748b">KODE PENDAFTARAN</div><div style="font-size:26px;font-weight:bold;letter-spacing:2px;color:#4f46e5">' + id + '</div></div>' +
    '<p>Simpan kode ini untuk Cek Status atau mengunggah ulang bukti pembayaran.</p>');
  return { id: id };
}

function status_(id, email) {
  const r = findReg_(String(id || '').trim().toUpperCase());
  if (!r || r.Email.toLowerCase() !== String(email || '').trim().toLowerCase()) throw new Error('Kode atau email tidak cocok.');
  const pays = rows_(SH.PAY).filter(p => p['ID Pendaftaran'] === r.ID);
  const last = pays[pays.length - 1] || {};
  return {
    id: r.ID, umkm: r['Nama UMKM'], status: r['Status Pendaftaran'], pembayaran: r['Status Pembayaran'],
    alasanBayar: last.Status === 'Ditolak' ? last.Alasan : '',
    stand: r['Status Pendaftaran'] === ST.OK ? r['Nomor Stand'] : '',
    catatan: [ST.OK, ST.REJ].indexOf(r['Status Pendaftaran']) > -1 ? r['Catatan Admin'] : ''
  };
}

function reupload_(id, email, file) {
  status_(id, email);
  return withLock_(() => {
    const r = findReg_(String(id).trim().toUpperCase());
    if (r['Status Pendaftaran'] !== ST.PAY_REJ) throw new Error('Unggah ulang hanya untuk pembayaran yang ditolak.');
    const f = saveProof_(file, r.ID);
    append_(SH.PAY, { 'ID Pembayaran': 'PAY-' + Utilities.getUuid().slice(0, 8).toUpperCase(), 'ID Pendaftaran': r.ID, 'Waktu': now_(), 'File ID': f.id, 'Nama File': f.name, 'Status': 'Menunggu' });
    update_(SH.REG, r._row, { 'Status Pembayaran': 'Menunggu', 'Status Pendaftaran': ST.WAIT_PAY, 'Diperbarui': now_() });
    log_('UMKM', r.ID, 'Unggah Ulang Bukti', f.name);
    return { ok: true };
  });
}

/* ===================== AUTH ADMIN ===================== */
function api_login(email, pw) {
  return run_(() => {
    email = String(email || '').trim().toLowerCase();
    const cache = CacheService.getScriptCache(), k = 'fail_' + email, fails = Number(cache.get(k) || 0);
    if (fails >= 5) throw new Error('Terlalu banyak percobaan. Coba lagi 15 menit lagi.');
    const a = rows_(SH.ADM).find(r => r.Email.toLowerCase() === email && r.Aktif.toUpperCase() === 'YA');
    if (!a || hash_(String(pw || ''), a.Salt) !== a['Password Hash']) { cache.put(k, String(fails + 1), 900); Utilities.sleep(800); throw new Error('Email atau password salah.'); }
    cache.remove(k);
    const token = Utilities.getUuid() + Utilities.getUuid();
    cache.put('tok_' + token, email, 21600);
    log_(email, '-', 'Login Admin', '');
    return { token: token, nama: a.Nama };
  });
}
function auth_(token) {
  const e = CacheService.getScriptCache().get('tok_' + String(token));
  if (!e) throw new Error('SESSION');
  return e;
}
function api_logout(token) { return run_(() => { const e = auth_(token); CacheService.getScriptCache().remove('tok_' + token); log_(e, '-', 'Logout Admin', ''); return true; }); }
