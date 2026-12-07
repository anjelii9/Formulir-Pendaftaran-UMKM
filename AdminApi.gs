/** Admin.gs - API khusus admin */
function api_list(token) {
  return run_(() => {
    auth_(token);
    const items = rows_(SH.REG).map(r => { delete r._row; return r; }).reverse();
    const count = s => items.filter(i => i['Status Pendaftaran'] === s).length;
    return { items: items, stats: { total: items.length, bayar: count(ST.WAIT_PAY), putus: count(ST.WAIT_DEC), ok: count(ST.OK), no: count(ST.REJ) + count(ST.PAY_REJ) } };
  });
}
function api_detail(token, id) {
  return run_(() => {
    auth_(token);
    const pays = rows_(SH.PAY).filter(p => p['ID Pendaftaran'] === id).map(p => ({ id: p['ID Pembayaran'], waktu: p.Waktu, nama: p['Nama File'], status: p.Status, alasan: p.Alasan, oleh: p['Diverifikasi Oleh'] }));
    return { pays: pays };
  });
}
function api_proof(token, payId) {
  return run_(() => {
    auth_(token);
    const p = rows_(SH.PAY).find(x => x['ID Pembayaran'] === payId);
    if (!p) throw new Error('Data tidak ditemukan.');
    const blob = DriveApp.getFileById(p['File ID']).getBlob();
    return { mime: blob.getContentType(), name: p['Nama File'], data: Utilities.base64Encode(blob.getBytes()) };
  });
}
function api_verify(token, id, accept, reason) {
  return run_(() => {
    const adm = auth_(token);
    reason = clean_(reason, 500);
    if (!accept && !reason) throw new Error('Alasan penolakan pembayaran wajib diisi.');
    const r = withLock_(() => {
      const reg = findReg_(id);
      if (!reg) throw new Error('Pendaftaran tidak ditemukan.');
      if (reg['Status Pendaftaran'] !== ST.WAIT_PAY) throw new Error('Status bukan Menunggu Verifikasi Pembayaran.');
      const pays = rows_(SH.PAY).filter(p => p['ID Pendaftaran'] === id && p.Status === 'Menunggu');
      const pay = pays[pays.length - 1];
      if (!pay) throw new Error('Tidak ada bukti pembayaran yang menunggu.');
      update_(SH.PAY, pay._row, { 'Status': accept ? 'Diterima' : 'Ditolak', 'Alasan': reason, 'Diverifikasi Oleh': adm, 'Waktu Verifikasi': now_() });
      update_(SH.REG, reg._row, { 'Status Pembayaran': accept ? 'Diterima' : 'Ditolak', 'Status Pendaftaran': accept ? ST.WAIT_DEC : ST.PAY_REJ, 'Diperbarui': now_() });
      log_(adm, id, accept ? 'Pembayaran Diterima' : 'Pembayaran Ditolak', reason);
      return reg;
    });
    if (accept) mail_(r.Email, 'Pembayaran diterima - ' + r['Nama UMKM'], 'Pembayaran Diterima', '<p>Halo <b>' + esc_(r['Nama Pemilik']) + '</b>,</p><p>Bukti pembayaran untuk <b>' + esc_(r['Nama UMKM']) + '</b> telah diverifikasi dan <b>diterima</b>. Pendaftaran Anda kini menunggu keputusan panitia. Kami akan mengirim email berikutnya.</p>');
    else mail_(r.Email, 'Pembayaran ditolak - ' + r['Nama UMKM'], 'Pembayaran Ditolak', '<p>Halo <b>' + esc_(r['Nama Pemilik']) + '</b>,</p><p>Bukti pembayaran untuk <b>' + esc_(r['Nama UMKM']) + '</b> belum dapat diterima.</p><div style="background:#fff1f2;border-left:4px solid #e11d48;padding:12px 16px;border-radius:8px"><b>Alasan:</b><br>' + esc_(reason) + '</div><p>Silakan unggah ulang bukti pembayaran melalui menu <b>Cek Status</b> dengan kode <b>' + esc_(r.ID) + '</b>.</p>');
    return true;
  });
}
function api_decide(token, id, approve, stand, reason) {
  return run_(() => {
    const adm = auth_(token);
    reason = clean_(reason, 500);
    stand = String(stand || '').trim().toUpperCase();
    if (approve && !/^[A-Z0-9\-]{1,10}$/.test(stand)) throw new Error('Nomor stand wajib diisi (huruf/angka/tanda -, maks 10 karakter).');
    if (!approve && !reason) throw new Error('Alasan penolakan wajib diisi.');
    const reg = withLock_(() => {
      const r = findReg_(id);
      if (!r) throw new Error('Pendaftaran tidak ditemukan.');
      if (r['Status Pendaftaran'] !== ST.WAIT_DEC) throw new Error('Pendaftaran belum/tidak dalam tahap keputusan.');
      if (approve) {
        if (rows_(SH.STD).some(s => s['Nomor Stand'].toUpperCase() === stand)) throw new Error('Nomor stand ' + stand + ' sudah dipakai UMKM lain.');
        append_(SH.STD, { 'Nomor Stand': stand, 'ID Pendaftaran': id, 'Nama UMKM': r['Nama UMKM'], 'Waktu': now_(), 'Ditetapkan Oleh': adm });
        update_(SH.REG, r._row, { 'Status Pendaftaran': ST.OK, 'Nomor Stand': stand, 'Catatan Admin': reason, 'Diperbarui': now_() });
        log_(adm, id, 'Pendaftaran Disetujui', 'Stand ' + stand + (reason ? ' | ' + reason : ''));
      } else {
        update_(SH.REG, r._row, { 'Status Pendaftaran': ST.REJ, 'Catatan Admin': reason, 'Diperbarui': now_() });
        log_(adm, id, 'Pendaftaran Ditolak', reason);
      }
      return r;
    });
    if (approve) approvedMail_(reg, stand, reason);
    else mail_(reg.Email, 'Hasil pendaftaran - ' + reg['Nama UMKM'], 'Pendaftaran Belum Dapat Diterima', '<p>Halo <b>' + esc_(reg['Nama Pemilik']) + '</b>,</p><p>Terima kasih telah mendaftar. Mohon maaf, pendaftaran <b>' + esc_(reg['Nama UMKM']) + '</b> belum dapat kami terima.</p><div style="background:#fff1f2;border-left:4px solid #e11d48;padding:12px 16px;border-radius:8px"><b>Alasan:</b><br>' + esc_(reason) + '</div><p>Terima kasih atas minat Anda.</p>');
    return true;
  });
}
function api_getEvent(token) { return run_(() => { auth_(token); return eventMap_(); }); }
function api_saveEvent(token, obj) {
  return run_(() => {
    const adm = auth_(token);
    withLock_(() => {
      const cur = rows_(SH.EVT);
      EVENT_KEYS.forEach(k => {
        if (obj[k] === undefined) return;
        let v = String(obj[k]).replace(/\r/g, '').slice(0, 3000);
        if (k === 'biaya') v = String(Number(v.replace(/\D/g, '')) || 0);
        const ex = cur.find(r => r.Kunci === k);
        if (ex) update_(SH.EVT, ex._row, { 'Nilai': v }); else append_(SH.EVT, { 'Kunci': k, 'Nilai': v });
      });
      log_(adm, '-', 'Ubah Info Event', '');
    });
    return true;
  });
}
function api_stands(token) { return run_(() => { auth_(token); return rows_(SH.STD).map(s => ({ stand: s['Nomor Stand'], id: s['ID Pendaftaran'], umkm: s['Nama UMKM'], waktu: s.Waktu })); }); }
function api_logs(token) { return run_(() => { auth_(token); return rows_(SH.LOG).slice(-200).reverse().map(l => ({ waktu: l.Waktu, pelaku: l.Pelaku, id: l['ID Pendaftaran'], aksi: l.Aksi, detail: l.Detail })); }); }
