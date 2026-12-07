/** Mail.gs - Template & pengiriman email */
function lines_(t) { return String(t || '').split('\n').map(s => s.trim()).filter(Boolean); }
function tpl_(title, inner) {
  const ev = eventMap_();
  return '<div style="background:#eef2ff;padding:24px 12px;font-family:Segoe UI,Arial,sans-serif"><div style="max-width:620px;margin:auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(30,41,120,.18)">' +
    '<div style="background:linear-gradient(135deg,#4f46e5,#06b6d4);padding:28px 28px 24px;color:#fff"><div style="font-size:12px;letter-spacing:2px;opacity:.85;text-transform:uppercase">' + esc_(ev.nama) + '</div><h1 style="margin:8px 0 0;font-size:22px">' + esc_(title) + '</h1></div>' +
    '<div style="padding:26px 28px;color:#1e293b;line-height:1.65;font-size:14px">' + inner + '</div>' +
    '<div style="background:#f8fafc;padding:16px 28px;color:#64748b;font-size:12px;text-align:center">' + esc_(ev.kontak) + '<br>Email ini dikirim otomatis, mohon tidak membalas.</div></div></div>';
}
function mail_(to, subject, title, inner) {
  try { MailApp.sendEmail({ to: to, subject: subject, htmlBody: tpl_(title, inner), name: 'Panitia UMKM Event Kampus' }); return true; }
  catch (e) { log_('SISTEM', '-', 'Email Gagal', to + ' | ' + e.message); return false; }
}
function approvedMail_(r, stand, note) {
  const ev = eventMap_();
  const ol = a => '<ol style="padding-left:20px;margin:6px 0">' + a.map(x => '<li>' + esc_(x) + '</li>').join('') + '</ol>';
  const ul = a => '<ul style="padding-left:20px;margin:6px 0">' + a.map(x => '<li>' + esc_(x) + '</li>').join('') + '</ul>';
  const inner = '<p>Halo <b>' + esc_(r['Nama Pemilik']) + '</b>,</p><p>Selamat! Pendaftaran <b>' + esc_(r['Nama UMKM']) + '</b> <b style="color:#059669">DITERIMA</b> sebagai peserta ' + esc_(ev.nama) + '.</p>' +
    '<div style="background:linear-gradient(135deg,#eef2ff,#ecfeff);border-radius:14px;padding:18px;text-align:center;margin:14px 0"><div style="font-size:12px;color:#64748b;letter-spacing:1px">NOMOR STAND ANDA</div><div style="font-size:36px;font-weight:bold;color:#4f46e5">' + esc_(stand) + '</div></div>' +
    (note ? '<div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:10px 14px;border-radius:8px"><b>Catatan admin:</b><br>' + esc_(note) + '</div>' : '') +
    '<h3 style="margin:18px 0 4px">Waktu & Lokasi</h3><table style="width:100%;font-size:14px"><tr><td style="width:90px;color:#64748b">Tanggal</td><td><b>' + esc_(ev.tanggal) + '</b></td></tr><tr><td style="color:#64748b">Jam</td><td><b>' + esc_(ev.jam) + '</b></td></tr><tr><td style="color:#64748b">Lokasi</td><td><b>' + esc_(ev.lokasi) + '</b></td></tr></table>' +
    '<h3 style="margin:18px 0 4px">Rundown Acara</h3>' + ol(lines_(ev.rundown)) +
    '<h3 style="margin:18px 0 4px">Persiapan & Perlengkapan Stand</h3>' + ul(lines_(ev.persiapan)) +
    '<h3 style="margin:18px 0 4px">Peraturan Selama Event</h3>' + ul(lines_(ev.peraturan));
  mail_(r.Email, 'Pendaftaran DITERIMA - Stand ' + stand, 'Selamat, Pendaftaran Diterima!', inner);
}
