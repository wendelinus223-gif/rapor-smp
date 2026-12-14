// === KONSTANTA & KONFIGURASI AWAL (JENJANG SMP) ===
const SUPER_ADMIN_USER = 'superadmin';
const SUPER_ADMIN_PASS = 'christo2026';
const OWNER_WA_NUMBER = '6281239502700';

const MAPEL_KOLOM_A = [
    'Pendidikan Agama & Budi Pekerti',
    'Pendidikan Pancasila dan Kewarganegaraan',
    'Bahasa Indonesia',
    'Matematika',
    'Ilmu Pengetahuan Alam (IPA)',
    'Ilmu Pengetahuan Sosial (IPS)',
    'Bahasa Inggris'
];

const MAPEL_KOLOM_B = [
    'Seni Budaya',
    'Pendidikan Jasmani, Olahraga dan Kesehatan (PJOK)',
    'Prakarya',
    'Informatika',
    'Muatan Lokal (Bahasa Daerah)'
];

const ALL_MAPEL_HEADER = [...MAPEL_KOLOM_A, ...MAPEL_KOLOM_B];
const KELAS_LIST = ['VII', 'VIII', 'IX'];

// Structure Data Default untuk Sekolah Pertama (SMP NEGERI 1 SOE)
const DEFAULT_SCHOOL_DATA = {
    status: 'active',
    waOperator: '-',
    auth: { pass: 'raporsmp', changed: true },
    sekolah: {
        pemerintahYayasan: 'PEMERINTAH KABUPATEN TIMOR TENGAH SELATAN',
        namaSekolah: 'SMP NEGERI 1 SOE',
        npsn: '50302030',
        alamat: 'Jl. Ahmad Yani No. 12',
        kodePosTelp: '85511 / (0388) 21001',
        desaKelurahan: 'Soe',
        kecamatan: 'Kota Soe',
        kabupaten: 'Timor Tengah Selatan',
        provinsi: 'Nusa Tenggara Timur',
        website: 'www.smpn1soe.sch.id',
        email: 'info@smpn1soe.sch.id',
        logoUrl: 'assets/img/logo-tutwuri.png',
        tahunAjaran: '2026/2027',
        semester: '2 (Genap)',
        kepsekNama: 'Drs. Yosafat T., M.Pd',
        kepsekNip: '19680512 199303 1 005',
        tempatTanggalCetak: 'Soe, 19 Juni 2027'
    },
    wali: [
        { kelas: 'VII', nama: 'Maria B, S.Pd', nip: '19820101 200501 2 001', username: '50302030-VII', pass: 'wali7' },
        { kelas: 'VIII', nama: 'Stefanus N, S.Pd', nip: '19850202 200801 1 002', username: '50302030-VIII', pass: 'wali8' },
        { kelas: 'IX', nama: 'Wendelinus Christo Snae, SE', nip: '19900606 202001 1 006', username: '50302030-IX', pass: 'wali9' }
    ],
    siswa: [
        {
            uid: 'SIS-50302030-IX-1', noUrut: 1, kelas: 'IX', nis: '2024001', nisn: '0113456789', nama: 'Aditya Pratama',
            ttl: 'Soe, 12 Januari 2011', jk: 'Laki-Laki', agama: 'Katolik', statusKeluarga: 'Anak Kandung',
            anakKe: 1, alamat: 'Jl. Cendana No. 4', telp: '081234567890', sekolahAsal: 'SD Negeri 1 Soe',
            diterimaKelas: 'VII', diterimaTanggal: '15 Juli 2024', ayah: 'Markus Pratama', ibu: 'Esteria S',
            alamatOrangTua: 'Jl. Cendana No. 4', pekerjaanAyah: 'PNS', pekerjaanIbu: 'Ibu Rumah Tangga',
            namaWali: '-', alamatWali: '-', telpWali: '-', pekerjaanWali: '-'
        },
        {
            uid: 'SIS-50302030-IX-2', noUrut: 2, kelas: 'IX', nis: '2024002', nisn: '0113456790', nama: 'Beatrix Neno',
            ttl: 'Soe, 25 Maret 2011', jk: 'Perempuan', agama: 'Kristen Protestan', statusKeluarga: 'Anak Kandung',
            anakKe: 2, alamat: 'Jl. Mawar No. 10', telp: '081234567891', sekolahAsal: 'SD Inpres Soe',
            diterimaKelas: 'VII', diterimaTanggal: '15 Juli 2024', ayah: 'Yohanes Neno', ibu: 'Marta R',
            alamatOrangTua: 'Jl. Mawar No. 10', pekerjaanAyah: 'Wiraswasta', pekerjaanIbu: 'Guru',
            namaWali: '-', alamatWali: '-', telpWali: '-', pekerjaanWali: '-'
        }
    ],
    nilai: [
        {
            nisn: '0113456789',
            siswaUid: 'SIS-50302030-IX-1',
            mapel: {
                'Pendidikan Agama & Budi Pekerti': { kkm: 75, uh1: 95, uh2: 95, uh3: 95, uts: 95, uas: 95, nilai: 95 },
                'Pendidikan Pancasila dan Kewarganegaraan': { kkm: 75, uh1: 88, uh2: 88, uh3: 88, uts: 88, uas: 88, nilai: 88 },
                'Bahasa Indonesia': { kkm: 75, uh1: 85, uh2: 85, uh3: 85, uts: 85, uas: 85, nilai: 85 },
                'Matematika': { kkm: 75, uh1: 96, uh2: 96, uh3: 96, uts: 96, uas: 96, nilai: 96 },
                'Ilmu Pengetahuan Alam (IPA)': { kkm: 75, uh1: 84, uh2: 84, uh3: 84, uts: 84, uas: 84, nilai: 84 },
                'Ilmu Pengetahuan Sosial (IPS)': { kkm: 75, uh1: 86, uh2: 86, uh3: 86, uts: 86, uas: 86, nilai: 86 },
                'Bahasa Inggris': { kkm: 75, uh1: 82, uh2: 82, uh3: 82, uts: 82, uas: 82, nilai: 82 },
                'Seni Budaya': { kkm: 75, uh1: 88, uh2: 88, uh3: 88, uts: 88, uas: 88, nilai: 88 },
                'Pendidikan Jasmani, Olahraga dan Kesehatan (PJOK)': { kkm: 75, uh1: 85, uh2: 85, uh3: 85, uts: 85, uas: 85, nilai: 85 },
                'Prakarya': { kkm: 75, uh1: 90, uh2: 90, uh3: 90, uts: 90, uas: 90, nilai: 90 },
                'Informatika': { kkm: 75, uh1: 90, uh2: 90, uh3: 90, uts: 90, uas: 90, nilai: 90 },
                'Muatan Lokal (Bahasa Daerah)': { kkm: 75, uh1: 90, uh2: 90, uh3: 90, uts: 90, uas: 90, nilai: 90 }
            },
            ekstra: [
                { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
                { nama: 'PMR / UKS', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan dan kesehatan yang baik' },
                { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
            ],
            absensi: { sakit: '0', izin: '1', alpa: '0' },
            catatan: 'Ananda menunjukkan penguasaan kompetensi yang baik pada sebagian besar mata pelajaran. Ananda telah memenuhi kriteria ketercapaian tujuan pembelajaran dengan stabil dan mampu mengikuti kegiatan belajar secara positif. Terus tingkatkan ketelitian dan motivasi belajar agar dapat meraih hasil yang lebih maksimal.',
            keputusan: 'Lulus'
        }
    ],
    administrasi: [],
    absensiBulanan: {}
};

// Database Multi-Sekolah SMP + Status Maintenance Global
const DEFAULT_MULTI_DB = {
    maintenance: {
        active: false,
        message: 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.'
    },
    schools: {
        "50302030": DEFAULT_SCHOOL_DATA
    }
};

// Helper mengecek apakah NIS/NISN merupakan tanda kosong / belum ada ('-')
function isBlankId(val) {
    const s = String(val ?? '').trim();
    return s === '' || s === '-' || s === '--' || s.toLowerCase() === 'null' || s.toLowerCase() === 'undefined';
}

// Helper format tampilan NIS / NISN agar selalu bersih ('-' jika kosong)
function formatDisplayId(val) {
    return isBlankId(val) ? '-' : String(val).trim();
}

// Helper kunci relasi internal unik per siswa (memakai NISN asli jika ada, atau UID jika NISN bertanda '-')
function getSiswaRelationKey(siswa) {
    if (!siswa) return '';
    if (!isBlankId(siswa.nisn)) return String(siswa.nisn).trim();
    return String(siswa.uid || '').trim();
}

// Helper mencocokkan objek nilai milik siswa tertentu secara akurat (aman untuk NISN = '-')
function isNilaiMatchSiswa(nilaiObj, siswa) {
    if (!nilaiObj || !siswa) return false;
    if (nilaiObj.siswaUid && siswa.uid) {
        return String(nilaiObj.siswaUid).trim() === String(siswa.uid).trim();
    }
    if (!isBlankId(siswa.nisn) && !isBlankId(nilaiObj.nisn)) {
        return String(nilaiObj.nisn).trim() === String(siswa.nisn).trim();
    }
    return String(nilaiObj.nisn || '').trim() === String(siswa.uid || '').trim();
}

// Pembersih karakter terlarang & nilai undefined agar Firebase tidak menolak data
function sanitizeFirebaseKeys(obj) {
    if (obj === undefined) return null;
    if (Array.isArray(obj)) {
        return obj.map(item => item === undefined ? null : sanitizeFirebaseKeys(item));
    } else if (obj !== null && typeof obj === 'object') {
        const cleanObj = {};
        Object.keys(obj).forEach(key => {
            if (obj[key] === undefined) return;
            const safeKey = key.replace(/[.#$\/\[\]]/g, ' - ').replace(/\s+/g, ' ').trim();
            cleanObj[safeKey] = sanitizeFirebaseKeys(obj[key]);
        });
        return cleanObj;
    }
    return obj;
}

// Helper mengonversi objek indeks Firebase {0:..., 1:...} kembali menjadi Array murni tanpa menghapus data
function toCleanArray(val) {
    if (Array.isArray(val)) return val.filter(item => item !== null && item !== undefined);
    if (val && typeof val === 'object') {
        return Object.keys(val)
            .sort((a, b) => Number(a) - Number(b))
            .map(k => val[k])
            .filter(item => item !== null && item !== undefined);
    }
    return [];
}

// Fungsi normalisasi struktur data SMP, pemberian UID unik & pembersih duplikat nilai
function normalizeSchoolData(schoolObj, npsnKey) {
    if (!schoolObj) return null;
    if (!schoolObj.status) schoolObj.status = 'active';
    if (!schoolObj.waOperator) schoolObj.waOperator = '-';
    if (!schoolObj.auth) schoolObj.auth = { pass: 'raporsmp', changed: true };
    if (!schoolObj.sekolah) schoolObj.sekolah = { namaSekolah: 'Sekolah', npsn: npsnKey };

    schoolObj.siswa = toCleanArray(schoolObj.siswa);
    const usedUids = new Set();

    schoolObj.siswa.forEach((s, idx) => {
        if (s) {
            s.kelas = String(s.kelas || 'VII').trim().toUpperCase();
            s.nisn = isBlankId(s.nisn) ? '-' : String(s.nisn).trim();
            s.nis = isBlankId(s.nis) ? '-' : String(s.nis).trim();

            if (!s.uid || usedUids.has(s.uid)) {
                const baseId = !isBlankId(s.nisn) ? s.nisn : `NONISN-${idx + 1}`;
                s.uid = `SIS-${npsnKey}-${s.kelas}-${baseId}-${idx}`;
            }
            usedUids.add(s.uid);
        }
    });

    schoolObj.administrasi = toCleanArray(schoolObj.administrasi);
    if (!schoolObj.absensiBulanan || typeof schoolObj.absensiBulanan !== 'object') {
        schoolObj.absensiBulanan = {};
    }

    // Deduplikasi data nilai berdasarkan kunci unik siswa (UID / NISN)
    const rawNilai = toCleanArray(schoolObj.nilai);
    const nilaiMap = new Map();
    const hitungTerisi = (item) => {
        if (!item || !item.mapel) return 0;
        return Object.values(item.mapel).filter(m => m && m.nilai !== '' && m.nilai !== null && !isNaN(m.nilai)).length;
    };

    rawNilai.forEach(n => {
        if (!n) return;
        const rawKey = String(n.siswaUid || n.nisn || '').trim();
        if (!rawKey || rawKey === '-') return;

        // Tautkan siswaUid jika cocok dengan salah satu siswa
        if (!n.siswaUid) {
            const matchedSiswa = schoolObj.siswa.find(s =>
                (!isBlankId(s.nisn) && String(s.nisn).trim() === rawKey) ||
                String(s.uid).trim() === rawKey
            );
            if (matchedSiswa) n.siswaUid = matchedSiswa.uid;
        }

        const dedupKey = String(n.siswaUid || rawKey).trim();

        if (n.mapel && n.mapel['Prakarya/Informatika']) {
            n.mapel['Prakarya - Informatika'] = n.mapel['Prakarya/Informatika'];
            delete n.mapel['Prakarya/Informatika'];
        }

        if (!nilaiMap.has(dedupKey)) {
            nilaiMap.set(dedupKey, n);
        } else {
            const existing = nilaiMap.get(dedupKey);
            if (hitungTerisi(n) >= hitungTerisi(existing)) {
                nilaiMap.set(dedupKey, n);
            }
        }
    });
    schoolObj.nilai = Array.from(nilaiMap.values());

    schoolObj.wali = toCleanArray(schoolObj.wali);
    if (schoolObj.wali.length === 0) {
        schoolObj.wali = KELAS_LIST.map((k, i) => ({
            kelas: k,
            nama: `Wali Kelas ${k}`,
            nip: '-',
            username: `${npsnKey}-${k}`,
            pass: `wali${i + 7}`
        }));
    } else {
        schoolObj.wali.forEach((w, i) => {
            if (!w.username) w.username = `${npsnKey}-${w.kelas}`;
            if (!w.pass) w.pass = `wali${i + 7}`;
        });
    }
    return schoolObj;
}

let multiDb = JSON.parse(localStorage.getItem('RAPOR_SMP_MULTI_DB')) || DEFAULT_MULTI_DB;
if (!multiDb || !multiDb.schools) {
    multiDb = DEFAULT_MULTI_DB;
}
if (!multiDb.maintenance) {
    multiDb.maintenance = {
        active: false,
        message: 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.'
    };
}
Object.keys(multiDb.schools).forEach(k => normalizeSchoolData(multiDb.schools[k], k));

let currentNpsn = sessionStorage.getItem('RAPOR_SMP_CURRENT_NPSN') || null;
let currentUserRole = sessionStorage.getItem('RAPOR_SMP_USER_ROLE') || 'admin';
let currentWaliKelas = sessionStorage.getItem('RAPOR_SMP_WALI_KELAS') || null;

// Pointer 'db' mengarah pada sekolah yang sedang login
let db = (currentNpsn && multiDb.schools[currentNpsn]) ? multiDb.schools[currentNpsn] : null;

// === BANNER & PROTEKSI MODE MAINTENANCE ===
function updateMaintenanceLoginBanner() {
    const isMaint = multiDb?.maintenance?.active === true;
    const msg = multiDb?.maintenance?.message || 'Sistem sedang dalam pemeliharaan & pembaruan. Silakan coba beberapa saat lagi.';
    const loginForm = document.getElementById('form-login');
    if (!loginForm) return;

    let banner = document.getElementById('maintenance-login-banner');
    if (isMaint) {
        if (!banner) {
            banner = document.createElement('div');
            banner.id = 'maintenance-login-banner';
            banner.className = 'mb-4 p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs leading-relaxed shadow-lg';
            loginForm.parentNode.insertBefore(banner, loginForm);
        }
        banner.innerHTML = `
            <div class="flex items-start gap-2.5">
                <span class="text-base">⚠️</span>
                <div>
                    <div class="font-extrabold text-amber-300 uppercase tracking-wide mb-0.5">Pemberitahuan Pemeliharaan Sistem</div>
                    <div>${msg}</div>
                    <div class="text-[10px] text-amber-400/80 mt-1">*Login Admin Sekolah & Wali Kelas ditutup sementara selama proses pembaruan.</div>
                </div>
            </div>
        `;
    } else if (banner) {
        banner.remove();
    }
}

function enforceMaintenanceKickout() {
    const isMaint = multiDb?.maintenance?.active === true;
    const loggedIn = sessionStorage.getItem('RAPOR_SMP_LOGGED_IN') === 'true';
    const role = sessionStorage.getItem('RAPOR_SMP_USER_ROLE');
    const isSuperAdminTest = sessionStorage.getItem('RAPOR_SMP_SUPERADMIN_IMPERSONATE') === 'true';

    if (isMaint && loggedIn && role !== 'superadmin' && !isSuperAdminTest) {
        const msg = multiDb?.maintenance?.message || 'Aplikasi sedang dalam pemeliharaan/pembaruan oleh pengelola.';
        sessionStorage.clear();
        alert(`⚠️ PEMBERITAHUAN MAINTENANCE\n\n${msg}\n\nSesi Anda ditutup sementara hingga pembaruan selesai.`);
        location.reload();
    }
}

// === FIREBASE REALTIME SINKRONISASI ===
let isFirebaseLoaded = false;
let isSavingLocal = false;

if (typeof realDB !== 'undefined') {
    realDB.ref('multiDbSmp').on('value', (snapshot) => {
        const val = snapshot.val();
        if (val && val.schools) {
            Object.keys(val.schools).forEach(k => normalizeSchoolData(val.schools[k], k));
            Object.keys(multiDb.schools).forEach(localNpsn => {
                if (!val.schools[localNpsn]) {
                    val.schools[localNpsn] = multiDb.schools[localNpsn];
                }
            });
            if (!val.maintenance) {
                val.maintenance = {
                    active: false,
                    message: 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.'
                };
            }
            multiDb = val;
            localStorage.setItem('RAPOR_SMP_MULTI_DB', JSON.stringify(multiDb));
            if (currentNpsn && multiDb.schools[currentNpsn]) {
                db = multiDb.schools[currentNpsn];
            }

            updateMaintenanceLoginBanner();
            enforceMaintenanceKickout();

            const isModalOpen = !document.getElementById('siswa-modal')?.classList.contains('hidden');

            if (sessionStorage.getItem('RAPOR_SMP_LOGGED_IN') === 'true') {
                if (!isFirebaseLoaded) checkAuth();

                const activeTag = document.activeElement ? document.activeElement.tagName : '';
                const isTyping = (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') &&
                                 document.getElementById('content-container')?.contains(document.activeElement);

                if (!isSavingLocal && !isTyping && !isModalOpen) {
                    if (currentUserRole === 'superadmin') {
                        renderSuperAdminPanel();
                    } else if (db) {
                        renderView();
                    }
                }
            }
            isFirebaseLoaded = true;
        } else {
            isFirebaseLoaded = true;
            saveDB();
        }
    }, (err) => {
        console.warn("Firebase offline atau belum aktif, menggunakan penyimpanan lokal:", err.message);
    });
}

// === PENYIMPANAN TERISOLASI PER WALI KELAS (ANTI TABRAKAN / OVERWRITE) ===
function saveDB(onSuccessOrScope) {
    const callback = typeof onSuccessOrScope === 'function' ? onSuccessOrScope : null;
    const scope = typeof onSuccessOrScope === 'string' ? onSuccessOrScope : 'auto';

    if (currentNpsn && db && currentUserRole !== 'superadmin') {
        normalizeSchoolData(db, currentNpsn);
        multiDb.schools[currentNpsn] = sanitizeFirebaseKeys(db);
    } else {
        multiDb = sanitizeFirebaseKeys(multiDb);
    }
    localStorage.setItem('RAPOR_SMP_MULTI_DB', JSON.stringify(multiDb));

    if (typeof realDB === 'undefined') {
        if (callback) callback();
        return;
    }

    isSavingLocal = true;
    try {
        if (currentUserRole === 'wali' && currentWaliKelas && currentNpsn && scope !== 'full') {
            const kelasSaya = currentWaliKelas;
            const siswaKelasSaya = (db.siswa || []).filter(s => s.kelas === kelasSaya);
            const nilaiKelasSaya = (db.nilai || []).filter(n => siswaKelasSaya.some(s => isNilaiMatchSiswa(n, s)));
            const waliObjSaya = (db.wali || []).find(w => w.kelas === kelasSaya);
            const admKelasSaya = (db.administrasi || []).filter(a => a.kelas === kelasSaya);

            const schoolRef = realDB.ref(`multiDbSmp/schools/${currentNpsn}`);
            schoolRef.transaction((serverSchool) => {
                if (!serverSchool) return sanitizeFirebaseKeys(db);

                const srvSiswa = toCleanArray(serverSchool.siswa);
                const otherSiswa = srvSiswa.filter(s => s && String(s.kelas).trim().toUpperCase() !== kelasSaya);
                serverSchool.siswa = [...otherSiswa, ...siswaKelasSaya];

                const srvNilai = toCleanArray(serverSchool.nilai);
                const otherNilai = srvNilai.filter(n => n && otherSiswa.some(os => isNilaiMatchSiswa(n, os)));
                serverSchool.nilai = [...otherNilai, ...nilaiKelasSaya];

                const srvWali = toCleanArray(serverSchool.wali);
                if (waliObjSaya && srvWali.length > 0) {
                    const wIdx = srvWali.findIndex(w => w && w.kelas === kelasSaya);
                    if (wIdx !== -1) srvWali[wIdx] = waliObjSaya;
                    serverSchool.wali = srvWali;
                }

                const srvAdm = toCleanArray(serverSchool.administrasi);
                const otherAdm = srvAdm.filter(a => a && a.kelas !== kelasSaya);
                serverSchool.administrasi = [...admKelasSaya, ...otherAdm];

                if (!serverSchool.absensiBulanan) serverSchool.absensiBulanan = {};
                if (db.absensiBulanan) {
                    Object.keys(db.absensiBulanan).forEach(bulan => {
                        if (!serverSchool.absensiBulanan[bulan]) serverSchool.absensiBulanan[bulan] = {};
                        siswaKelasSaya.forEach(s => {
                            const rKey = getSiswaRelationKey(s);
                            if (db.absensiBulanan[bulan]?.[rKey]) {
                                serverSchool.absensiBulanan[bulan][rKey] = db.absensiBulanan[bulan][rKey];
                            }
                        });
                    });
                }

                return sanitizeFirebaseKeys(serverSchool);
            })
            .then(() => {
                if (callback) callback();
            })
            .catch(err => {
                console.error("Gagal sinkronisasi terisolasi Wali Kelas ke Firebase:", err);
                alert("Gagal sinkron ke server Firebase: " + err.message);
            })
            .finally(() => {
                setTimeout(() => { isSavingLocal = false; }, 400);
            });
            return;
        }

        if (currentNpsn && currentUserRole !== 'superadmin') {
            realDB.ref(`multiDbSmp/schools/${currentNpsn}`).set(multiDb.schools[currentNpsn])
                .then(() => {
                    if (callback) callback();
                })
                .catch(err => {
                    console.error("Gagal menyimpan ke Firebase:", err);
                    alert("Gagal sinkron ke server Firebase: " + err.message);
                })
                .finally(() => {
                    setTimeout(() => { isSavingLocal = false; }, 400);
                });
        } else {
            realDB.ref('multiDbSmp').set(multiDb)
                .then(() => {
                    if (callback) callback();
                })
                .catch(err => {
                    console.error("Gagal menyimpan ke Firebase:", err);
                })
                .finally(() => {
                    setTimeout(() => { isSavingLocal = false; }, 400);
                });
        }
    } catch (syncErr) {
        isSavingLocal = false;
        console.error("Error sinkronisasi Firebase:", syncErr);
        alert("Terjadi kesalahan saat mengirim data ke server: " + syncErr.message);
    }
}

// Tarik paksa data terbaru langsung dari Firebase untuk sekolah aktif
function tarikDataDariServer() {
    if (typeof realDB === 'undefined') {
        alert("Koneksi Firebase tidak aktif di halaman ini!");
        return;
    }
    if (!currentNpsn) {
        alert("NPSN sekolah tidak ditemukan. Silakan login ulang.");
        return;
    }
    realDB.ref(`multiDbSmp/schools/${currentNpsn}`).once('value')
        .then(snapshot => {
            const val = snapshot.val();
            if (!val) {
                alert(`Data sekolah dengan NPSN ${currentNpsn} belum ditemukan di server Firebase.`);
                return;
            }
            normalizeSchoolData(val, currentNpsn);
            multiDb.schools[currentNpsn] = val;
            db = val;
            localStorage.setItem('RAPOR_SMP_MULTI_DB', JSON.stringify(multiDb));
            renderView();

            const jmlNilaiIX = db.nilai.filter(n => {
                const sw = db.siswa.find(s => isNilaiMatchSiswa(n, s));
                return sw && sw.kelas === 'IX';
            }).length;

            alert(
                `Sinkronisasi Server Berhasil! (NPSN: ${currentNpsn})\n\n` +
                `• Total Siswa di Server: ${db.siswa.length} siswa\n` +
                `• Total Data Nilai Masuk: ${db.nilai.length} siswa (Kelas IX: ${jmlNilaiIX} siswa)`
            );
        })
        .catch(err => {
            alert("Gagal mengambil data dari server: " + err.message);
        });
}

let currentTab = 'dashboard';
let currentSiswaIndex = 0;
let currentSiswaUid = null;
let selectedKelasFilter = 'SEMUA';
let adminSubTab = 'siswa';
let selectedAdmKelas = 'SEMUA';
let selectedAbsenBulan = 'Juli';

// Helper untuk mendapatkan daftar siswa sesuai peran & filter aktif
function getActiveFilteredSiswa() {
    if (!db || !Array.isArray(db.siswa)) return [];
    if (currentUserRole === 'wali' && currentWaliKelas) {
        return db.siswa.filter(s => s.kelas === currentWaliKelas);
    }
    if (selectedKelasFilter !== 'SEMUA') {
        return db.siswa.filter(s => s.kelas === selectedKelasFilter);
    }
    return db.siswa;
}

// Helper untuk mendapatkan objek siswa yang sedang aktif dipilih (konsisten via UID)
function getSelectedSiswa() {
    if (!db || !Array.isArray(db.siswa) || db.siswa.length === 0) return null;
    const filteredList = getActiveFilteredSiswa();
    if (filteredList.length === 0) {
        currentSiswaUid = null;
        return null;
    }

    if (currentSiswaUid) {
        const foundByUid = filteredList.find(s => s.uid === currentSiswaUid);
        if (foundByUid) {
            currentSiswaIndex = db.siswa.findIndex(s => s.uid === foundByUid.uid);
            return foundByUid;
        }
    }

    const candidate = db.siswa[currentSiswaIndex];
    if (candidate && filteredList.some(s => s.uid === candidate.uid)) {
        currentSiswaUid = candidate.uid;
        return candidate;
    }

    const firstSiswa = filteredList[0];
    currentSiswaUid = firstSiswa.uid;
    currentSiswaIndex = db.siswa.findIndex(s => s.uid === firstSiswa.uid);
    return firstSiswa;
}

// Helper mengambil nama Orang Tua / Wali siswa untuk Tanda Tangan Rapor
function getNamaOrtuWaliRapor(siswa) {
    if (!siswa) return '';
    const cleanVal = (v) => {
        const str = String(v || '').trim();
        if (!str || str === '-' || str === '--' || str === '.' || str.toLowerCase() === 'tidak ada') return '';
        return str;
    };
    const wali = cleanVal(siswa.namaWali);
    const ayah = cleanVal(siswa.ayah);
    const ibu = cleanVal(siswa.ibu);

    if (wali) return wali;
    if (ayah) return ayah;
    if (ibu) return ibu;
    return '';
}

// === INISIALISASI APLIKASI ===
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') lucide.createIcons();
    updateMaintenanceLoginBanner();
    enforceMaintenanceKickout();
    checkAuth();
    if (currentUserRole === 'superadmin' && sessionStorage.getItem('RAPOR_SMP_LOGGED_IN') === 'true') {
        renderSuperAdminPanel();
    } else if (db) {
        renderView();
    }
});

// Delegasi klik otomatis untuk tombol "Unduh Form Biodata" & "Unduh Form Nilai"
document.addEventListener('click', (e) => {
    const btn = e.target.closest('button, a');
    if (!btn || btn.hasAttribute('onclick')) return;
    const txt = (btn.innerText || btn.textContent || '').trim().toLowerCase();
    const idAttr = (btn.id || '').toLowerCase();

    if (
        (txt.includes('unduh') || txt.includes('download') || txt.includes('template')) &&
        (txt.includes('biodata') || idAttr.includes('biodata'))
    ) {
        e.preventDefault();
        downloadFormBiodataCSV();
    } else if (
        (txt.includes('unduh') || txt.includes('download') || txt.includes('template')) &&
        (txt.includes('nilai') || idAttr.includes('nilai'))
    ) {
        e.preventDefault();
        downloadFormNilaiCSV();
    }
});

function checkAuth() {
    const loggedIn = sessionStorage.getItem('RAPOR_SMP_LOGGED_IN');
    const savedRole = sessionStorage.getItem('RAPOR_SMP_USER_ROLE');
    const isSuperAdminTest = sessionStorage.getItem('RAPOR_SMP_SUPERADMIN_IMPERSONATE') === 'true';

    if (loggedIn === 'true' && savedRole === 'superadmin') {
        currentUserRole = 'superadmin';
        document.getElementById('login-modal')?.classList.add('hidden');
        document.getElementById('main-app')?.classList.remove('hidden');
        return;
    }

    if (multiDb?.maintenance?.active === true && loggedIn === 'true' && !isSuperAdminTest) {
        enforceMaintenanceKickout();
        return;
    }

    if (loggedIn === 'true' && currentNpsn && multiDb.schools && multiDb.schools[currentNpsn]) {
        db = normalizeSchoolData(multiDb.schools[currentNpsn], currentNpsn);
        
        currentUserRole = savedRole || 'admin';
        currentWaliKelas = sessionStorage.getItem('RAPOR_SMP_WALI_KELAS') || null;

        if (currentUserRole === 'wali' && currentWaliKelas) {
            selectedKelasFilter = currentWaliKelas;
            selectedAdmKelas = currentWaliKelas;
        }

        getSelectedSiswa();

        document.getElementById('login-modal')?.classList.add('hidden');
        document.getElementById('main-app')?.classList.remove('hidden');
        
        const userDisplay = document.getElementById('user-display');
        if (userDisplay) {
            const btnBackSuperAdmin = isSuperAdminTest
                ? `<button type="button" onclick="returnToSuperAdmin()" class="ml-2 px-2 py-0.5 text-[10px] bg-amber-500 hover:bg-amber-400 text-slate-950 rounded font-extrabold shadow transition-all">⬅ Kembali ke Super Admin</button>`
                : '';

            if (currentUserRole === 'admin') {
                userDisplay.innerHTML = `${db.sekolah.namaSekolah} <span class="px-1.5 py-0.5 text-[9px] bg-blue-500/20 text-blue-300 rounded font-bold">Admin Sekolah</span>${btnBackSuperAdmin}`;
            } else {
                const wObj = db.wali ? db.wali.find(w => w.kelas === currentWaliKelas) : null;
                userDisplay.innerHTML = `${wObj ? wObj.nama : 'Wali Kelas'} <span class="px-1.5 py-0.5 text-[9px] bg-emerald-500/20 text-emerald-300 rounded font-bold">🔒 Terkunci: Wali Kelas ${currentWaliKelas}</span>${btnBackSuperAdmin}`;
            }
        }
    } else {
        document.getElementById('login-modal')?.classList.remove('hidden');
        document.getElementById('main-app')?.classList.add('hidden');
        updateMaintenanceLoginBanner();
    }
}

// === INTERAKSI MODAL REGISTRASI & LOGIN ===
function toggleRegisterModal(show) {
    if (show && multiDb?.maintenance?.active === true) {
        alert(`⚠️ PEMBERITAHUAN MAINTENANCE\n\n${multiDb.maintenance.message}\n\nPendaftaran sekolah baru ditutup sementara selama pemeliharaan.`);
        return;
    }

    const regModal = document.getElementById('register-modal');
    const loginModal = document.getElementById('login-modal');
    
    if (show) {
        if (regModal) regModal.classList.remove('hidden');
        if (loginModal) loginModal.classList.add('hidden');
    } else {
        if (regModal) regModal.classList.add('hidden');
        if (loginModal) loginModal.classList.remove('hidden');
        updateMaintenanceLoginBanner();
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function handleRegister(e) {
    e.preventDefault();
    if (multiDb?.maintenance?.active === true) {
        alert(`⚠️ PEMBERITAHUAN MAINTENANCE\n\n${multiDb.maintenance.message}`);
        return;
    }

    const npsn = document.getElementById('reg-npsn').value.trim();
    const namaSekolah = document.getElementById('reg-nama').value.trim();
    const waOperator = document.getElementById('reg-wa')?.value.trim() || '-';
    const password = document.getElementById('reg-pass').value.trim();

    if (!multiDb.schools) multiDb.schools = {};

    if (multiDb.schools[npsn]) {
        alert('NPSN Sekolah sudah terdaftar!');
        return;
    }

    multiDb.schools[npsn] = {
        status: 'pending',
        waOperator: waOperator,
        tglDaftar: new Date().toLocaleDateString('id-ID'),
        auth: { pass: password, changed: true },
        sekolah: {
            pemerintahYayasan: 'PEMERINTAH KABUPATEN / YAYASAN',
            namaSekolah: namaSekolah,
            npsn: npsn,
            alamat: 'Jl. Utama No. 1',
            kodePosTelp: '- / -',
            desaKelurahan: '-',
            kecamatan: '-',
            kabupaten: '-',
            provinsi: '-',
            website: '-',
            email: '-',
            logoUrl: 'assets/img/logo-tutwuri.png',
            tahunAjaran: '2026/2027',
            semester: '1 (Ganjil)',
            kepsekNama: '-',
            kepsekNip: '-',
            tempatTanggalCetak: '-'
        },
        wali: [
            { kelas: 'VII', nama: 'Wali Kelas VII', nip: '-', username: `${npsn}-VII`, pass: 'wali7' },
            { kelas: 'VIII', nama: 'Wali Kelas VIII', nip: '-', username: `${npsn}-VIII`, pass: 'wali8' },
            { kelas: 'IX', nama: 'Wali Kelas IX', nip: '-', username: `${npsn}-IX`, pass: 'wali9' }
        ],
        siswa: [],
        nilai: [],
        administrasi: [],
        absensiBulanan: {}
    };

    saveDB('full');
    alert(
        `Pengajuan pendaftaran ${namaSekolah} (NPSN: ${npsn}) berhasil dikirim!\n\n` +
        `Status akun saat ini: MENUNGGU KONFIRMASI.\n` +
        `Anda akan diarahkan ke WhatsApp Pemilik Aplikasi untuk aktivasi akun.`
    );

    const pesanWa = encodeURIComponent(
        `Halo Pemilik Aplikasi Rapor SMP, saya telah mendaftarkan sekolah baru:\n` +
        `• Nama Sekolah: ${namaSekolah}\n` +
        `• NPSN: ${npsn}\n` +
        `• No. WA Operator: ${waOperator}\n` +
        `Mohon konfirmasi aktivasi akun sekolah kami. Terima kasih.`
    );
    window.open(`https://wa.me/${OWNER_WA_NUMBER}?text=${pesanWa}`, '_blank');
    
    document.getElementById('form-register')?.reset();
    toggleRegisterModal(false);
    const loginUserEl = document.getElementById('login-user');
    if (loginUserEl) loginUserEl.value = npsn;
}

// === PROSES LOGIN (SUPER ADMIN, ADMIN SEKOLAH & WALI KELAS) ===
const formLoginEl = document.getElementById('form-login');
if (formLoginEl) {
    formLoginEl.addEventListener('submit', (e) => {
        e.preventDefault();
        try {
            const userInput = (document.getElementById('login-user')?.value || '').trim();
            const passInput = (document.getElementById('login-pass')?.value || '').trim();

            if (!userInput || !passInput) {
                alert('Harap isi Username dan Password terlebih dahulu!');
                return;
            }

            if (userInput === SUPER_ADMIN_USER && passInput === SUPER_ADMIN_PASS) {
                currentNpsn = null;
                currentUserRole = 'superadmin';
                currentWaliKelas = null;
                sessionStorage.setItem('RAPOR_SMP_USER_ROLE', 'superadmin');
                sessionStorage.setItem('RAPOR_SMP_LOGGED_IN', 'true');
                sessionStorage.removeItem('RAPOR_SMP_CURRENT_NPSN');
                sessionStorage.removeItem('RAPOR_SMP_WALI_KELAS');
                sessionStorage.removeItem('RAPOR_SMP_SUPERADMIN_IMPERSONATE');
                renderSuperAdminPanel();
                return;
            }

            if (multiDb?.maintenance?.active === true) {
                updateMaintenanceLoginBanner();
                alert(
                    `⚠️ MAAF, SEDANG DALAM PEMELIHARAAN SISTEM (MAINTENANCE)\n\n` +
                    `${multiDb.maintenance.message}\n\n` +
                    `Silakan coba login kembali setelah proses pembaruan selesai.`
                );
                return;
            }

            if (!multiDb || !multiDb.schools) {
                multiDb = DEFAULT_MULTI_DB;
            }

            if (multiDb.schools[userInput]) {
                const schoolAcc = normalizeSchoolData(multiDb.schools[userInput], userInput);

                if (schoolAcc.status === 'pending') {
                    alert(
                        `Akun sekolah ${schoolAcc.sekolah.namaSekolah} masih MENUNGGU KONFIRMASI dari Pemilik Aplikasi.\n\n` +
                        `Silakan hubungi WhatsApp Pemilik Aplikasi untuk mengaktifkan akun sekolah Anda.`
                    );
                    return;
                }

                if (schoolAcc.auth && String(passInput) === String(schoolAcc.auth.pass)) {
                    currentNpsn = userInput;
                    currentUserRole = 'admin';
                    currentWaliKelas = null;
                    selectedKelasFilter = 'SEMUA';
                    selectedAdmKelas = 'SEMUA';
                    currentSiswaIndex = 0;
                    currentSiswaUid = null;

                    sessionStorage.setItem('RAPOR_SMP_CURRENT_NPSN', currentNpsn);
                    sessionStorage.setItem('RAPOR_SMP_USER_ROLE', 'admin');
                    sessionStorage.removeItem('RAPOR_SMP_WALI_KELAS');
                    sessionStorage.removeItem('RAPOR_SMP_SUPERADMIN_IMPERSONATE');
                    sessionStorage.setItem('RAPOR_SMP_LOGGED_IN', 'true');
                    
                    db = schoolAcc;
                    getSelectedSiswa();
                    checkAuth();
                    renderView();
                    return;
                } else {
                    alert('Password Admin Sekolah salah!');
                    return;
                }
            }

            let waliFound = false;
            let passwordMatch = false;
            let schoolPending = false;

            Object.keys(multiDb.schools).forEach(npsnKey => {
                if (passwordMatch || schoolPending) return;
                const school = normalizeSchoolData(multiDb.schools[npsnKey], npsnKey);
                
                if (school && Array.isArray(school.wali)) {
                    const wObj = school.wali.find(w => {
                        if (!w) return false;
                        const uname = w.username ? String(w.username).trim().toLowerCase() : `${npsnKey}-${w.kelas}`.toLowerCase();
                        return uname === userInput.toLowerCase();
                    });

                    if (wObj) {
                        waliFound = true;
                        if (school.status === 'pending') {
                            schoolPending = true;
                            alert(`Akun sekolah ${school.sekolah.namaSekolah} belum diaktifkan oleh Pemilik Aplikasi.`);
                            return;
                        }
                        if (String(wObj.pass || '').trim() === passInput) {
                            passwordMatch = true;
                            currentNpsn = npsnKey;
                            currentUserRole = 'wali';
                            currentWaliKelas = wObj.kelas;
                            selectedKelasFilter = wObj.kelas;
                            selectedAdmKelas = wObj.kelas;
                            currentSiswaIndex = 0;
                            currentSiswaUid = null;

                            sessionStorage.setItem('RAPOR_SMP_CURRENT_NPSN', currentNpsn);
                            sessionStorage.setItem('RAPOR_SMP_USER_ROLE', 'wali');
                            sessionStorage.setItem('RAPOR_SMP_WALI_KELAS', currentWaliKelas);
                            sessionStorage.removeItem('RAPOR_SMP_SUPERADMIN_IMPERSONATE');
                            sessionStorage.setItem('RAPOR_SMP_LOGGED_IN', 'true');

                            db = school;
                            getSelectedSiswa();
                            checkAuth();
                            renderView();
                        }
                    }
                }
            });

            if (schoolPending) return;

            if (waliFound && !passwordMatch) {
                alert('Password Wali Kelas salah! Periksa kembali huruf besar/kecil password Anda.');
                return;
            }

            if (!waliFound) {
                alert('Username tidak ditemukan!\n\n• Untuk Admin: ketik NPSN Sekolah (Contoh: 50302030)\n• Untuk Wali Kelas: ketik NPSN-KELAS (Contoh: 50302030-VII)');
            }
        } catch (err) {
            console.error("Login Error:", err);
            alert("Terjadi kesalahan saat memproses login: " + err.message);
        }
    });
}

function logout() {
    sessionStorage.clear();
    location.reload();
}

async function switchTab(tabId) {
    if (currentUserRole === 'superadmin') {
        renderSuperAdminPanel();
        return;
    }
    if (currentUserRole === 'wali' && tabId === 'identitas-sekolah') {
        alert("Akses dibatasi. Identitas Sekolah hanya dapat dikelola oleh Admin Sekolah.");
        return;
    }

    // Redirect otomatis jika memanggil tab lama ke dalam pusat Administrasi Kelas
    if (tabId === 'identitas-siswa') {
        tabId = 'administrasi';
        adminSubTab = 'siswa';
    } else if (tabId === 'capaian') {
        tabId = 'administrasi';
        adminSubTab = 'nilai';
    }

    currentTab = tabId;
    const container = document.getElementById('content-container');
    if (container) {
        container.classList.remove('morph-active');
        container.classList.add('morph-enter');

        setTimeout(() => {
            renderView();
            container.classList.remove('morph-enter');
            container.classList.add('morph-active');
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 150);
    }

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.className = 'tab-btn px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white transition-all';
    });
    const activeTop = document.getElementById(`top-tab-${tabId.split('-')[0]}`);
    if (activeTop) activeTop.className = 'tab-btn px-4 py-2 text-xs font-medium rounded-lg text-white bg-blue-600 shadow-md transition-all';

    document.querySelectorAll('.side-btn').forEach(btn => {
        btn.className = 'side-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800/60 hover:text-white transition-all';
    });
    const activeSide = document.getElementById(`side-tab-${tabId}`);
    if (activeSide) activeSide.className = 'side-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-blue-400 bg-blue-600/10 border border-blue-500/20 transition-all';
}

function calculateRanksForKelas(kelasTarget) {
    if (!db || !Array.isArray(db.siswa)) return {};
    const siswaInKelas = db.siswa.filter(s => s.kelas === kelasTarget);
    
    const siswaTotals = siswaInKelas.map(siswa => {
        const nilaiObj = Array.isArray(db.nilai) ? db.nilai.find(n => isNilaiMatchSiswa(n, siswa)) : null;
        let total = 0;
        let count = 0;
        if (nilaiObj && nilaiObj.mapel) {
            Object.values(nilaiObj.mapel).forEach(m => {
                if (m.nilai !== '' && m.nilai !== null && !isNaN(m.nilai)) {
                    total += parseFloat(m.nilai);
                    count++;
                }
            });
        }
        return { uid: siswa.uid, total, count };
    });

    siswaTotals.sort((a, b) => b.total - a.total);

    const ranks = {};
    siswaTotals.forEach((item, index) => {
        ranks[item.uid] = item.total > 0 ? (index + 1) : '-';
    });

    return ranks;
}

function getSiswaRank(siswa) {
    if (!siswa) return '-';
    const ranks = calculateRanksForKelas(siswa.kelas);
    const r = ranks[siswa.uid];
    return r !== undefined ? r : '-';
}

function checkKelengkapanSiswa(siswa) {
    if (!siswa) return { status: false, persentase: 0 };
    
    const listMapel = [...MAPEL_KOLOM_A, ...MAPEL_KOLOM_B];
    const nilaiObj = Array.isArray(db.nilai) ? db.nilai.find(n => isNilaiMatchSiswa(n, siswa)) : null;
    if (!nilaiObj || !nilaiObj.mapel) return { status: false, persentase: 0 };

    let terisi = 0;
    listMapel.forEach(m => {
        if (nilaiObj.mapel[m] && nilaiObj.mapel[m].nilai !== '' && nilaiObj.mapel[m].nilai !== null) {
            terisi++;
        }
    });

    const persentase = Math.round((terisi / listMapel.length) * 100);
    return { status: persentase === 100, persentase };
}

// === PEMUAT VIEW MODULAR ASINKRONUS ===
async function loadView(fileName) {
    try {
        const response = await fetch(`views/${fileName}`);
        if (response.ok) {
            return await response.text();
        }
        return `<p class="text-red-400 p-4">Gagal memuat tampilan views/${fileName}</p>`;
    } catch (err) {
        return `<p class="text-red-400 p-4">Error memuat tampilan: ${err.message}</p>`;
    }
}

async function renderView() {
    if (!db) return;
    normalizeSchoolData(db, currentNpsn);
    const container = document.getElementById('content-container');
    if (!container) return;

    switch (currentTab) {
        case 'dashboard': 
            container.innerHTML = await loadView('dashboard.html');
            initDashboardData();
            break;
        case 'sampul': 
            container.innerHTML = await loadView('sampul.html');
            initSampulData();
            break;
        case 'identitas-sekolah': 
            container.innerHTML = await loadView('identitas-sekolah.html');
            initSekolahData();
            break;
        case 'identitas-siswa': 
            container.innerHTML = await loadView('identitas-siswa.html');
            initSiswaTable();
            break;
        case 'identitas-wali': 
            container.innerHTML = await loadView('identitas-wali.html');
            initWaliTable();
            break;
        case 'capaian': 
            container.innerHTML = await loadView('capaian.html');
            initCapaianData();
            break;
        case 'administrasi':
            container.innerHTML = await loadView('administrasi.html');
            initAdministrasiData();
            break;
        case 'backup': 
            container.innerHTML = await loadView('backup.html');
            initBackupView();
            break;
        case 'panduan': 
            container.innerHTML = await loadView('panduan.html');
            break;
        default: 
            container.innerHTML = await loadView('dashboard.html');
            initDashboardData();
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// === FUNGSI INISIALISASI ELEMEN VIEW MODULAR ===

function initDashboardData() {
    if (!db) return;
    const elTotal = document.getElementById('dash-total-siswa');
    const elSekolah = document.getElementById('dash-nama-sekolah');
    const elNpsn = document.getElementById('dash-npsn-sekolah');
    const elTahun = document.getElementById('dash-tahun-ajaran');
    const elSem = document.getElementById('dash-semester');

    const totalSiswaFilter = currentUserRole === 'wali' 
        ? db.siswa.filter(s => s.kelas === currentWaliKelas).length 
        : db.siswa.length;

    if (elTotal) elTotal.innerHTML = `${totalSiswaFilter} <span class="text-xs font-normal text-slate-400">Siswa ${currentUserRole === 'wali' ? 'Kelas ' + currentWaliKelas : ''}</span>`;
    if (elSekolah) elSekolah.innerText = db.sekolah.namaSekolah;
    if (elNpsn) elNpsn.innerText = db.sekolah.npsn || currentNpsn;
    if (elTahun) elTahun.innerText = db.sekolah.tahunAjaran;
    if (elSem) elSem.innerText = `Semester: ${db.sekolah.semester}`;

    const targetSiswaList = currentUserRole === 'wali' 
        ? db.siswa.filter(s => s.kelas === currentWaliKelas)
        : db.siswa;

    const counts = { 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0 };
    let totalNilaiMasuk = 0;

    targetSiswaList.forEach(s => {
        const n = db.nilai.find(x => isNilaiMatchSiswa(x, s));
        if (n && n.mapel) {
            Object.values(n.mapel).forEach(m => {
                if (m.nilai !== '' && m.nilai !== null && !isNaN(m.nilai)) {
                    const details = getNilaiDetails(m.nilai);
                    const p = details.predikat.replace('+', '');
                    if (counts[p] !== undefined) counts[p]++;
                    totalNilaiMasuk++;
                }
            });
        }
    });

    const elStatPredikat = document.getElementById('dash-stat-predikat');
    if (elStatPredikat) {
        elStatPredikat.innerHTML = ['A', 'B', 'C', 'D', 'E'].map(p => {
            const pct = totalNilaiMasuk > 0 ? Math.round((counts[p] / totalNilaiMasuk) * 100) : 0;
            const color = p === 'A' ? 'bg-emerald-500' : p === 'B' ? 'bg-blue-500' : p === 'C' ? 'bg-amber-500' : 'bg-rose-500';
            return `
                <div>
                    <div class="flex justify-between text-xs mb-1">
                        <span class="text-slate-300 font-bold">Predikat ${p}</span>
                        <span class="text-slate-400">${counts[p]} Nilai (${pct}%)</span>
                    </div>
                    <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div class="h-full ${color} transition-all duration-500" style="width: ${pct}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    let lengkapCount = 0;
    targetSiswaList.forEach(s => {
        if (checkKelengkapanSiswa(s).status) lengkapCount++;
    });

    const totalSiswa = targetSiswaList.length;
    const pctLengkap = totalSiswa > 0 ? Math.round((lengkapCount / totalSiswa) * 100) : 0;

    const elStatKelengkapan = document.getElementById('dash-stat-kelengkapan');
    if (elStatKelengkapan) {
        elStatKelengkapan.innerHTML = `
            <div class="flex justify-between items-center text-xs">
                <span class="text-slate-300">Siswa Rapor Lengkap:</span>
                <span class="font-bold text-emerald-400 text-sm">${lengkapCount} / ${totalSiswa} Siswa</span>
            </div>
            <div class="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-500 transition-all duration-500" style="width: ${pctLengkap}%"></div>
            </div>
            <p class="text-[11px] text-slate-400">${pctLengkap}% seluruh data nilai mata pelajaran telah terisi penuh.</p>
        `;
    }
}

function initSampulData() {
    if (!db) return;
    const filteredSiswa = getActiveFilteredSiswa();
    const siswa = getSelectedSiswa() || { nama: '................', nis: '-', nisn: '-' };
    
    const selectSampul = document.getElementById('sampul-siswa-select');
    if (selectSampul) {
        selectSampul.innerHTML = filteredSiswa.map((s) => {
            const actualIndex = db.siswa.findIndex(x => x.uid === s.uid);
            return `<option value="${actualIndex}" ${actualIndex === currentSiswaIndex ? 'selected' : ''}>${s.nama} (Kelas ${s.kelas})</option>`;
        }).join('');
    }

    const elLogo = document.getElementById('sampul-logo');
    const elNama = document.getElementById('sampul-nama-siswa');
    const elNis = document.getElementById('sampul-nis-nisn');
    const elYayasan = document.getElementById('sampul-yayasan');
    const elSekolah = document.getElementById('sampul-sekolah');
    const elTahun = document.getElementById('sampul-tahun');

    if (elLogo) elLogo.src = db.sekolah.logoUrl;
    if (elNama) elNama.innerText = siswa.nama;
    if (elNis) elNis.innerText = `${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}`;
    if (elYayasan) elYayasan.innerText = db.sekolah.pemerintahYayasan;
    if (elSekolah) elSekolah.innerText = db.sekolah.namaSekolah;
    if (elTahun) elTahun.innerText = `TAHUN AJARAN ${db.sekolah.tahunAjaran}`;
}

// === FUNGSI CETAK SAMPUL RAPOR SMP F4 ===
function printSampulF4() {
    if (!db || !db.sekolah) {
        alert("Data sekolah belum dimuat.");
        return;
    }
    const siswa = getSelectedSiswa() || { nama: '................', nis: '-', nisn: '-', kelas: '-' };
    const sek = db.sekolah;
    const logoSrc = new URL(sek.logoUrl || 'assets/img/logo-tutwuri.png', window.location.href).href;

    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser. Harap izinkan pop-up untuk mencetak.");
        return;
    }

    printWin.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Sampul Rapor - ${siswa.nama}</title>
            <style>
                @page {
                    size: 215mm 330mm;
                    margin: 12.7mm;
                }
                @media print {
                    html, body {
                        width: 215mm;
                        height: 330mm;
                    }
                }
                html, body {
                    width: 100%;
                    max-width: 189.6mm;
                    margin: 0 auto;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Times New Roman', serif;
                    text-align: center;
                    color: #000;
                    padding: 12mm 8mm;
                    height: 304mm;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    align-items: center;
                }
                .judul-1 { font-size: 24pt; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; margin: 0; }
                .judul-2 { font-size: 16pt; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; margin: 8px 0 0 0; }
                .judul-3 { font-size: 18pt; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; margin: 4px 0 0 0; }
                .logo { height: 195px; width: auto; object-fit: contain; margin: 0 auto 36px auto; display: block; }
                .label-siswa { font-size: 13pt; margin: 0 0 8px 0; }
                .nama-siswa { font-size: 18pt; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 22px 0; }
                .nis-siswa { font-size: 15pt; font-weight: bold; margin: 0; }
                .footer-yayasan { font-size: 12pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; margin: 0 0 6px 0; }
                .footer-sekolah { font-size: 18pt; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; margin: 0 0 14px 0; }
                .footer-tahun { font-size: 12pt; font-weight: bold; text-transform: uppercase; margin: 0; }
            </style>
        </head>
        <body>
            <div style="padding-top: 10px;">
                <h1 class="judul-1">LAPORAN</h1>
                <h2 class="judul-2">HASIL PENCAPAIAN KOMPETENSI PESERTA DIDIK</h2>
                <h2 class="judul-3">SEKOLAH MENENGAH PERTAMA (SMP)</h2>
            </div>

            <div style="width: 100%; margin: auto 0;">
                <img src="${logoSrc}" class="logo" onerror="this.style.display='none'">
                <p class="label-siswa">Nama Peserta Didik :</p>
                <p class="nama-siswa">${siswa.nama}</p>
                <p class="label-siswa">NIS / NISN :</p>
                <p class="nis-siswa">${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}</p>
            </div>

            <div style="width: 100%; padding-bottom: 10px;">
                <p class="footer-yayasan">${sek.pemerintahYayasan || '-'}</p>
                <p class="footer-sekolah">${sek.namaSekolah || '-'}</p>
                <p class="footer-tahun">TAHUN AJARAN ${sek.tahunAjaran || '-'}</p>
            </div>
            <script>
                window.onload = function() {
                    setTimeout(function() { window.print(); }, 250);
                };
            <\/script>
        </body>
        </html>
    `);
    printWin.document.close();
}
function printSampul() { printSampulF4(); }
function cetakSampul() { printSampulF4(); }

function initSekolahData() {
    if (!db) return;
    if (currentUserRole === 'wali') {
        alert("Menu Identitas Sekolah hanya dapat diubah oleh Admin Sekolah.");
        switchTab('dashboard');
        return;
    }
    if (document.getElementById('sek-yayasan')) document.getElementById('sek-yayasan').value = db.sekolah.pemerintahYayasan || '';
    if (document.getElementById('sek-nama')) document.getElementById('sek-nama').value = db.sekolah.namaSekolah || '';
    if (document.getElementById('sek-alamat')) document.getElementById('sek-alamat').value = db.sekolah.alamat || '';
    if (document.getElementById('sek-kodepos')) document.getElementById('sek-kodepos').value = db.sekolah.kodePosTelp || '';
    if (document.getElementById('sek-desa')) document.getElementById('sek-desa').value = db.sekolah.desaKelurahan || '';
    if (document.getElementById('sek-kecamatan')) document.getElementById('sek-kecamatan').value = db.sekolah.kecamatan || '';
    if (document.getElementById('sek-kabupaten')) document.getElementById('sek-kabupaten').value = db.sekolah.kabupaten || '';
    if (document.getElementById('sek-provinsi')) document.getElementById('sek-provinsi').value = db.sekolah.provinsi || '';
    if (document.getElementById('sek-logo')) document.getElementById('sek-logo').value = db.sekolah.logoUrl || '';
    if (document.getElementById('sek-tahun')) document.getElementById('sek-tahun').value = db.sekolah.tahunAjaran || '';
    if (document.getElementById('sek-semester')) document.getElementById('sek-semester').value = db.sekolah.semester || '';
    if (document.getElementById('sek-kepsek')) document.getElementById('sek-kepsek').value = db.sekolah.kepsekNama || '';
    if (document.getElementById('sek-nip')) document.getElementById('sek-nip').value = db.sekolah.kepsekNip || '';
    if (document.getElementById('sek-tempat-cetak')) document.getElementById('sek-tempat-cetak').value = db.sekolah.tempatTanggalCetak || '';
}

function saveIdentitasSekolah() {
    if (!db || !db.sekolah) return;
    if (currentUserRole === 'wali') {
        alert("Akses ditolak. Hanya Admin Sekolah yang dapat menyimpan data identitas sekolah.");
        return;
    }

    db.sekolah.pemerintahYayasan = document.getElementById('sek-yayasan')?.value || '';
    db.sekolah.namaSekolah = document.getElementById('sek-nama')?.value || '';
    db.sekolah.alamat = document.getElementById('sek-alamat')?.value || '';
    db.sekolah.kodePosTelp = document.getElementById('sek-kodepos')?.value || '';
    db.sekolah.desaKelurahan = document.getElementById('sek-desa')?.value || '';
    db.sekolah.kecamatan = document.getElementById('sek-kecamatan')?.value || '';
    db.sekolah.kabupaten = document.getElementById('sek-kabupaten')?.value || '';
    db.sekolah.provinsi = document.getElementById('sek-provinsi')?.value || '';
    db.sekolah.logoUrl = document.getElementById('sek-logo')?.value || '';
    db.sekolah.tahunAjaran = document.getElementById('sek-tahun')?.value || '';
    db.sekolah.semester = document.getElementById('sek-semester')?.value || '';
    db.sekolah.kepsekNama = document.getElementById('sek-kepsek')?.value || '';
    db.sekolah.kepsekNip = document.getElementById('sek-nip')?.value || '';
    db.sekolah.tempatTanggalCetak = document.getElementById('sek-tempat-cetak')?.value || '';

    saveDB(() => {
        alert("Data Identitas Sekolah berhasil disimpan!");
    });
}

function printIdentitasSekolah() {
    if (!db || !db.sekolah) {
        alert("Data sekolah tidak ditemukan.");
        return;
    }
    const sek = db.sekolah;
    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    printWin.document.write(`
        <html>
        <head>
            <title>Identitas Satuan Pendidikan - ${sek.namaSekolah}</title>
            <style>
                @page { size: 215mm 330mm; margin: 15mm; }
                body { font-family: 'Times New Roman', serif; font-size: 11pt; line-height: 1.6; color: #000; }
                h2 { text-align: center; text-transform: uppercase; font-size: 14pt; margin-bottom: 25px; font-weight: bold; border-bottom: 2px solid #000; padding-bottom: 5px; }
                table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                td { padding: 6px 4px; vertical-align: top; }
                .ttd-box { float: right; text-align: center; margin-top: 40px; width: 250px; }
            </style>
        </head>
        <body onload="window.print()">
            <h2>IDENTITAS SATUAN PENDIDIKAN</h2>
            <table>
                <tr><td width="35">1.</td><td width="220">Nama Sekolah</td><td width="15">:</td><td style="font-weight:bold;">${sek.namaSekolah}</td></tr>
                <tr><td>2.</td><td>NPSN</td><td>:</td><td>${sek.npsn || '-'}</td></tr>
                <tr><td>3.</td><td>Pemerintah / Yayasan</td><td>:</td><td>${sek.pemerintahYayasan}</td></tr>
                <tr><td>4.</td><td>Alamat Sekolah</td><td>:</td><td>${sek.alamat}</td></tr>
                <tr><td>5.</td><td>Kode Pos / Telepon</td><td>:</td><td>${sek.kodePosTelp}</td></tr>
                <tr><td>6.</td><td>Desa / Kelurahan</td><td>:</td><td>${sek.desaKelurahan}</td></tr>
                <tr><td>7.</td><td>Kecamatan</td><td>:</td><td>${sek.kecamatan}</td></tr>
                <tr><td>8.</td><td>Kabupaten / Kota</td><td>:</td><td>${sek.kabupaten}</td></tr>
                <tr><td>9.</td><td>Provinsi</td><td>:</td><td>${sek.provinsi}</td></tr>
                <tr><td>10.</td><td>Situs Web (Website)</td><td>:</td><td>${sek.website || '-'}</td></tr>
                <tr><td>11.</td><td>Email Sekolah</td><td>:</td><td>${sek.email || '-'}</td></tr>
                <tr><td>12.</td><td>Nama Kepala Sekolah</td><td>:</td><td style="font-weight:bold;">${sek.kepsekNama}</td></tr>
                <tr><td>13.</td><td>NIP Kepala Sekolah</td><td>:</td><td>${sek.kepsekNip}</td></tr>
            </table>

            <div style="margin-top: 40px; clear: both;">
                <div class="ttd-box">
                    <p>${sek.tempatTanggalCetak}</p>
                    <p>Kepala Sekolah,</p>
                    <br><br><br><br>
                    <p><strong><u>${sek.kepsekNama}</u></strong></p>
                    <p>NIP. ${sek.kepsekNip}</p>
                </div>
            </div>
        </body>
        </html>
    `);
    printWin.document.close();
}

function initSiswaTable() {
    if (!db) return;
    db.siswa.sort((a, b) => (a.nama || '').localeCompare(b.nama || ''));

    if (currentUserRole === 'wali') {
        selectedKelasFilter = currentWaliKelas;
    }

    const filteredSiswa = selectedKelasFilter === 'SEMUA' ? db.siswa : db.siswa.filter(s => s.kelas === selectedKelasFilter);
    const tbody = document.getElementById('table-body-siswa');

    const filterEl = document.getElementById('filter-kelas-siswa');
    if (filterEl) {
        filterEl.value = selectedKelasFilter;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }

    if (!tbody) return;

    if (filteredSiswa.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-slate-500">Tidak ada data siswa untuk kelas ini.</td></tr>`;
        return;
    }

    tbody.innerHTML = filteredSiswa.map((s, idx) => {
        const rank = getSiswaRank(s);
        const statKelengkapan = checkKelengkapanSiswa(s);
        const badgeKelengkapan = statKelengkapan.status 
            ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">100% Lengkap</span>`
            : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">${statKelengkapan.persentase}% Terisi</span>`;

        return `
            <tr>
                <td class="p-3">${idx + 1}</td>
                <td class="p-3 font-semibold text-white">
                    <div>${s.nama}</div>
                    <div class="mt-1">${badgeKelengkapan}</div>
                </td>
                <td class="p-3">${formatDisplayId(s.nis)} / ${formatDisplayId(s.nisn)}</td>
                <td class="p-3 font-bold text-blue-400">Kelas ${s.kelas}</td>
                <td class="p-3 text-center">
                    <span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${rank !== '-' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-500'}">
                        Peringkat ${rank}
                    </span>
                </td>
                <td class="p-3">${s.jk}</td>
                <td class="p-3 text-center space-x-2">
                    <button type="button" onclick="openSiswaModal('${s.uid}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white text-xs rounded">Edit</button>
                    <button type="button" onclick="deleteSiswa('${s.uid}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs rounded">Hapus</button>
                    <button type="button" onclick="printLembarIdentitas('${s.uid}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded">Cetak</button>
                </td>
            </tr>
        `;
    }).join('');
}

// === FUNGSI CETAK LEMBAR IDENTITAS SISWA SMP ===
function printLembarIdentitas(uidOrIdx) {
    if (!db || !db.siswa) {
        alert("Data siswa tidak ditemukan.");
        return;
    }
    const s = typeof uidOrIdx === 'string'
        ? db.siswa.find(x => x.uid === uidOrIdx)
        : db.siswa[uidOrIdx];

    if (!s) {
        alert("Data siswa tidak ditemukan.");
        return;
    }
    if (currentUserRole === 'wali' && s.kelas !== currentWaliKelas) {
        alert(`Akses dikunci! Anda hanya dapat mencetak biodata siswa Kelas ${currentWaliKelas}.`);
        return;
    }

    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    printWin.document.write(`
        <html>
        <head>
            <title>Identitas Peserta Didik - ${s.nama}</title>
            <style>
                @page { size: 215mm 330mm; margin: 12.7mm; }
                body { font-family: 'Times New Roman', serif; font-size: 11pt; line-height: 1.4; color: #000; }
                h2 { text-align: center; text-transform: uppercase; font-size: 13pt; margin-bottom: 20px; font-weight: bold; }
                table { width: 100%; border-collapse: collapse; }
                td { padding: 4px; vertical-align: top; }
                .photo-box { width: 3cm; height: 4cm; border: 1px solid #000; text-align: center; line-height: 4cm; float: left; margin-top: 20px; }
                .ttd-box { float: right; text-align: center; margin-top: 20px; width: 250px; }
            </style>
        </head>
        <body onload="window.print()">
            <h2>KETERANGAN TENTANG DIRI PESERTA DIDIK</h2>
            <table>
                <tr><td width="30">1.</td><td width="200">Nama Peserta Didik (Lengkap)</td><td width="10">:</td><td style="font-weight:bold;">${s.nama}</td></tr>
                <tr><td>2.</td><td>NIS / NISN</td><td>:</td><td>${formatDisplayId(s.nis)} / ${formatDisplayId(s.nisn)}</td></tr>
                <tr><td>3.</td><td>Tempat, Tanggal Lahir</td><td>:</td><td>${s.ttl}</td></tr>
                <tr><td>4.</td><td>Jenis Kelamin</td><td>:</td><td>${s.jk}</td></tr>
                <tr><td>5.</td><td>Agama</td><td>:</td><td>${s.agama}</td></tr>
                <tr><td>6.</td><td>Status dalam Keluarga</td><td>:</td><td>${s.statusKeluarga}</td></tr>
                <tr><td>7.</td><td>Anak Ke-</td><td>:</td><td>${s.anakKe}</td></tr>
                <tr><td>8.</td><td>Alamat Peserta Didik</td><td>:</td><td>${s.alamat}</td></tr>
                <tr><td>9.</td><td>Nomor Telepon Rumah</td><td>:</td><td>${s.telp}</td></tr>
                <tr><td>10.</td><td>Sekolah Asal (SD/MI)</td><td>:</td><td>${s.sekolahAsal}</td></tr>
                <tr><td>11.</td><td>Diterima di Sekolah Ini</td><td>:</td><td>Kelas ${s.diterimaKelas}, Tanggal ${s.diterimaTanggal}</td></tr>
                <tr><td>12.</td><td>Nama Orang Tua</td><td>:</td><td>a. Ayah: ${s.ayah}<br>b. Ibu: ${s.ibu}</td></tr>
                <tr><td>13.</td><td>Alamat Orang Tua</td><td>:</td><td>${s.alamatOrangTua}</td></tr>
                <tr><td>14.</td><td>Pekerjaan Orang Tua</td><td>:</td><td>a. Ayah: ${s.pekerjaanAyah}<br>b. Ibu: ${s.pekerjaanIbu}</td></tr>
                <tr><td>15.</td><td>Nama Wali Peserta Didik</td><td>:</td><td>${s.namaWali}</td></tr>
                <tr><td>16.</td><td>Alamat Wali</td><td>:</td><td>${s.alamatWali}</td></tr>
                <tr><td>17.</td><td>Pekerjaan Wali</td><td>:</td><td>${s.pekerjaanWali}</td></tr>
            </table>

            <div style="margin-top: 30px; clear: both;">
                <div class="photo-box">Pasfoto 3x4</div>
                <div class="ttd-box">
                    <p>${db.sekolah.tempatTanggalCetak}</p>
                    <p>Kepala Sekolah,</p>
                    <br><br><br>
                    <p><strong><u>${db.sekolah.kepsekNama}</u></strong></p>
                    <p>NIP. ${db.sekolah.kepsekNip}</p>
                </div>
            </div>
        </body>
        </html>
    `);
    printWin.document.close();
}

function initWaliTable() {
    if (!db) return;
    const tbody = document.getElementById('table-body-wali');
    if (!tbody) return;

    const npsnAktif = db.sekolah.npsn || currentNpsn;

    tbody.innerHTML = db.wali.map((w, idx) => {
        const isDisabled = (currentUserRole === 'wali' && w.kelas !== currentWaliKelas) ? 'disabled' : '';
        const isPassHidden = currentUserRole === 'wali' ? 'type="password"' : 'type="text"';
        const displayUser = w.username || `${npsnAktif}-${w.kelas}`;

        return `
            <tr class="${isDisabled ? 'opacity-50 bg-slate-900/30' : ''}">
                <td class="p-3 font-bold text-blue-400">Kelas ${w.kelas}</td>
                <td class="p-3">
                    <input type="text" id="wali-nama-${idx}" value="${w.nama}" ${isDisabled} class="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white">
                </td>
                <td class="p-3">
                    <input type="text" id="wali-nip-${idx}" value="${w.nip}" ${isDisabled} class="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white">
                </td>
                <td class="p-3">
                    <div class="text-[10px] text-slate-400 font-mono mb-0.5">User: ${displayUser}</div>
                    <input ${isPassHidden} id="wali-pass-${idx}" value="${w.pass}" ${isDisabled} class="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-amber-300 font-bold text-xs">
                </td>
                <td class="p-3 text-center">
                    <button type="button" onclick="saveWali(${idx})" ${isDisabled} class="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded">
                        Simpan
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function initCapaianData() {
    if (!db) return;
    if (currentUserRole === 'wali') {
        selectedKelasFilter = currentWaliKelas;
    }

    const filteredSiswa = getActiveFilteredSiswa();
    const activeSiswa = getSelectedSiswa();

    const selectSiswa = document.getElementById('siswa-select');
    const filterEl = document.getElementById('filter-kelas-nilai');

    if (filterEl) {
        filterEl.value = selectedKelasFilter;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }

    if (selectSiswa) {
        if (filteredSiswa.length === 0) {
            selectSiswa.innerHTML = `<option value="-1">-- Tidak ada siswa di kelas ini --</option>`;
        } else {
            selectSiswa.innerHTML = filteredSiswa.map((s) => {
                const actualIndex = db.siswa.findIndex(x => x.uid === s.uid);
                const isSelected = activeSiswa && activeSiswa.uid === s.uid;
                return `<option value="${actualIndex}" ${isSelected ? 'selected' : ''}>${s.nama} (Kelas ${s.kelas})</option>`;
            }).join('');
        }
    }

    const editorBox = document.getElementById('rapor-sheet-editor');
    if (editorBox) {
        editorBox.innerHTML = loadRaporEditor();
        recalculateAllMapelSummary(false);
    }
}

// === FUNGSI LOGIKA AKSI SISWA & NILAI ===

function saveWali(idx) {
    if (!db || !db.wali || !db.wali[idx]) return;
    if (currentUserRole === 'wali' && db.wali[idx].kelas !== currentWaliKelas) {
        alert("Anda tidak memiliki akses mengubah data wali kelas lain.");
        return;
    }

    db.wali[idx].nama = document.getElementById(`wali-nama-${idx}`)?.value.trim() || '';
    db.wali[idx].nip = document.getElementById(`wali-nip-${idx}`)?.value.trim() || '';
    
    const npsnAktif = db.sekolah.npsn || currentNpsn;
    db.wali[idx].username = `${npsnAktif}-${db.wali[idx].kelas}`;

    const passInput = document.getElementById(`wali-pass-${idx}`);
    if (passInput && passInput.value.trim() !== '') {
        db.wali[idx].pass = passInput.value.trim();
    }

    saveDB(() => {
        initWaliTable();
        alert(
            `Data Wali Kelas ${db.wali[idx].kelas} berhasil disimpan & disinkronkan!\n\n` +
            `Detail Login Wali Kelas:\n` +
            `• Username : ${db.wali[idx].username}\n` +
            `• Password : ${db.wali[idx].pass}`
        );
    });
}

function setKelasFilter(val) {
    if (currentUserRole === 'wali') {
        selectedKelasFilter = currentWaliKelas;
    } else {
        selectedKelasFilter = val;
    }
    const filtered = getActiveFilteredSiswa();
    if (filtered.length > 0) {
        currentSiswaUid = filtered[0].uid;
        currentSiswaIndex = db.siswa.findIndex(s => s.uid === filtered[0].uid);
    } else {
        currentSiswaUid = null;
        currentSiswaIndex = 0;
    }
    renderView();
}

function openSiswaModal(uidOrIdx) {
    const modal = document.getElementById('siswa-modal');
    if (!modal) return;

    const selectKelas = document.getElementById('f-kelas');
    if (selectKelas) selectKelas.disabled = false;

    const isNew = uidOrIdx === -1 || uidOrIdx === '-1' || uidOrIdx === 'NEW';

    if (isNew) {
        modal.classList.remove('hidden');
        document.getElementById('edit-siswa-index').value = 'NEW';
        document.getElementById('modal-siswa-title').innerText = currentUserRole === 'wali'
            ? `Tambah Peserta Didik Baru (Kelas ${currentWaliKelas})`
            : "Tambah Peserta Didik Baru";
        document.getElementById('form-full-siswa').reset();

        // Default '-' jika siswa belum memiliki NIS / NISN
        document.getElementById('f-nis').value = '-';
        document.getElementById('f-nisn').value = '-';

        if (currentUserRole === 'wali' && selectKelas) {
            selectKelas.value = currentWaliKelas;
            selectKelas.disabled = true;
        }
    } else {
        const s = typeof uidOrIdx === 'string'
            ? db.siswa.find(x => x.uid === uidOrIdx)
            : db.siswa[uidOrIdx];

        if (!s) {
            alert("Data siswa tidak ditemukan.");
            return;
        }
        if (currentUserRole === 'wali' && s.kelas !== currentWaliKelas) {
            alert(`Akses dikunci! Anda hanya dapat mengedit siswa Kelas ${currentWaliKelas}.`);
            return;
        }

        modal.classList.remove('hidden');
        document.getElementById('edit-siswa-index').value = s.uid;
        document.getElementById('modal-siswa-title').innerText = `Edit Data Peserta Didik (${s.nama})`;

        document.getElementById('f-nama').value = s.nama || '';
        if (selectKelas) selectKelas.value = s.kelas || 'VII';
        document.getElementById('f-nis').value = formatDisplayId(s.nis);
        document.getElementById('f-nisn').value = formatDisplayId(s.nisn);
        document.getElementById('f-ttl').value = s.ttl || '';
        document.getElementById('f-jk').value = s.jk || 'Laki-Laki';
        document.getElementById('f-agama').value = s.agama || '';
        document.getElementById('f-statusKeluarga').value = s.statusKeluarga || 'Anak Kandung';
        document.getElementById('f-anakKe').value = s.anakKe || 1;
        document.getElementById('f-alamat').value = s.alamat || '';
        document.getElementById('f-telp').value = s.telp || '';
        document.getElementById('f-sekolahAsal').value = s.sekolahAsal || '';
        document.getElementById('f-diterimaKelas').value = s.diterimaKelas || 'VII';
        document.getElementById('f-diterimaTanggal').value = s.diterimaTanggal || '';
        document.getElementById('f-ayah').value = s.ayah || '';
        document.getElementById('f-ibu').value = s.ibu || '';
        document.getElementById('f-alamatOrangTua').value = s.alamatOrangTua || '';
        document.getElementById('f-pekerjaanAyah').value = s.pekerjaanAyah || '';
        document.getElementById('f-pekerjaanIbu').value = s.pekerjaanIbu || '';
        document.getElementById('f-namaWali').value = s.namaWali || '-';
        document.getElementById('f-alamatWali').value = s.alamatWali || '-';
        document.getElementById('f-pekerjaanWali').value = s.pekerjaanWali || '-';

        if (currentUserRole === 'wali' && selectKelas) {
            selectKelas.disabled = true;
        }
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeSiswaModal() {
    document.getElementById('siswa-modal')?.classList.add('hidden');
}

function saveFullSiswa(e) {
    e.preventDefault();
    if (!db) return;
    if (!Array.isArray(db.siswa)) db.siswa = [];

    const editKey = document.getElementById('edit-siswa-index').value;
    const isNew = editKey === 'NEW' || editKey === '-1';

    const targetKelas = currentUserRole === 'wali' ? currentWaliKelas : document.getElementById('f-kelas').value;
    const rawNisn = document.getElementById('f-nisn').value.trim();
    const rawNis = document.getElementById('f-nis').value.trim();

    // Jika kosong atau '-', simpan sebagai '-' dan izinkan dipakai oleh banyak siswa
    const newNisn = isBlankId(rawNisn) ? '-' : rawNisn;
    const newNis = isBlankId(rawNis) ? '-' : rawNis;

    // Cek duplikat HANYA jika NISN berisi nomor asli (bukan '-')
    if (!isBlankId(newNisn)) {
        const duplicateNisn = db.siswa.find(s => !isBlankId(s.nisn) && String(s.nisn).trim() === newNisn && (isNew || s.uid !== editKey));
        if (duplicateNisn) {
            alert(`NISN ${newNisn} sudah digunakan oleh siswa "${duplicateNisn.nama}" (Kelas ${duplicateNisn.kelas}). Jika belum memiliki NISN, isi dengan tanda (-).`);
            return;
        }
    }

    if (isNew) {
        const generatedUid = `SIS-${currentNpsn}-${targetKelas}-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
        const siswaObj = {
            uid: generatedUid,
            noUrut: db.siswa.length + 1,
            nama: document.getElementById('f-nama').value.trim(),
            kelas: targetKelas,
            nis: newNis,
            nisn: newNisn,
            ttl: document.getElementById('f-ttl').value.trim(),
            jk: document.getElementById('f-jk').value,
            agama: document.getElementById('f-agama').value.trim(),
            statusKeluarga: document.getElementById('f-statusKeluarga').value.trim(),
            anakKe: document.getElementById('f-anakKe').value,
            alamat: document.getElementById('f-alamat').value.trim(),
            telp: document.getElementById('f-telp').value.trim(),
            sekolahAsal: document.getElementById('f-sekolahAsal').value.trim(),
            diterimaKelas: document.getElementById('f-diterimaKelas').value.trim(),
            diterimaTanggal: document.getElementById('f-diterimaTanggal').value.trim(),
            ayah: document.getElementById('f-ayah').value.trim(),
            ibu: document.getElementById('f-ibu').value.trim(),
            alamatOrangTua: document.getElementById('f-alamatOrangTua').value.trim(),
            pekerjaanAyah: document.getElementById('f-pekerjaanAyah').value.trim(),
            pekerjaanIbu: document.getElementById('f-pekerjaanIbu').value.trim(),
            namaWali: document.getElementById('f-namaWali').value.trim(),
            alamatWali: document.getElementById('f-alamatWali').value.trim(),
            pekerjaanWali: document.getElementById('f-pekerjaanWali').value.trim()
        };
        db.siswa.push(siswaObj);
        currentSiswaUid = generatedUid;
        currentSiswaIndex = db.siswa.length - 1;
    } else {
        const targetIdx = db.siswa.findIndex(s => s.uid === editKey || String(db.siswa.indexOf(s)) === editKey);
        if (targetIdx === -1) {
            alert("Data siswa tidak ditemukan di database!");
            return;
        }
        if (currentUserRole === 'wali' && db.siswa[targetIdx].kelas !== currentWaliKelas) {
            alert(`Akses ditolak! Anda tidak dapat mengubah data siswa Kelas ${db.siswa[targetIdx].kelas}.`);
            return;
        }

        const oldSiswa = { ...db.siswa[targetIdx] };
        const oldRelKey = getSiswaRelationKey(oldSiswa);
        const fixedUid = oldSiswa.uid || `SIS-${currentNpsn}-${targetKelas}-${Date.now()}-${targetIdx}`;

        db.siswa[targetIdx] = {
            ...oldSiswa,
            uid: fixedUid,
            nama: document.getElementById('f-nama').value.trim(),
            kelas: targetKelas,
            nis: newNis,
            nisn: newNisn,
            ttl: document.getElementById('f-ttl').value.trim(),
            jk: document.getElementById('f-jk').value,
            agama: document.getElementById('f-agama').value.trim(),
            statusKeluarga: document.getElementById('f-statusKeluarga').value.trim(),
            anakKe: document.getElementById('f-anakKe').value,
            alamat: document.getElementById('f-alamat').value.trim(),
            telp: document.getElementById('f-telp').value.trim(),
            sekolahAsal: document.getElementById('f-sekolahAsal').value.trim(),
            diterimaKelas: document.getElementById('f-diterimaKelas').value.trim(),
            diterimaTanggal: document.getElementById('f-diterimaTanggal').value.trim(),
            ayah: document.getElementById('f-ayah').value.trim(),
            ibu: document.getElementById('f-ibu').value.trim(),
            alamatOrangTua: document.getElementById('f-alamatOrangTua').value.trim(),
            pekerjaanAyah: document.getElementById('f-pekerjaanAyah').value.trim(),
            pekerjaanIbu: document.getElementById('f-pekerjaanIbu').value.trim(),
            namaWali: document.getElementById('f-namaWali').value.trim(),
            alamatWali: document.getElementById('f-alamatWali').value.trim(),
            pekerjaanWali: document.getElementById('f-pekerjaanWali').value.trim()
        };

        const updatedSiswa = db.siswa[targetIdx];
        const newRelKey = getSiswaRelationKey(updatedSiswa);

        // Perbarui referensi nilai jika NISN berubah dari '-' ke nomor asli atau sebaliknya
        if (Array.isArray(db.nilai)) {
            const nilaiRef = db.nilai.find(n => isNilaiMatchSiswa(n, oldSiswa));
            if (nilaiRef) {
                nilaiRef.siswaUid = fixedUid;
                nilaiRef.nisn = newRelKey;
            }
        }

        // Perbarui referensi absensi bulanan jika kunci relasi berubah
        if (oldRelKey !== newRelKey && db.absensiBulanan) {
            Object.keys(db.absensiBulanan).forEach(bln => {
                if (db.absensiBulanan[bln]?.[oldRelKey]) {
                    db.absensiBulanan[bln][newRelKey] = db.absensiBulanan[bln][oldRelKey];
                    delete db.absensiBulanan[bln][oldRelKey];
                }
            });
        }

        currentSiswaUid = fixedUid;
        currentSiswaIndex = targetIdx;
    }

    saveDB(() => {
        closeSiswaModal();
        renderView();
    });
}

function deleteSiswa(uidOrIdx) {
    const idx = typeof uidOrIdx === 'string'
        ? db.siswa.findIndex(s => s.uid === uidOrIdx)
        : uidOrIdx;

    if (idx === -1 || !db.siswa[idx]) return;
    if (currentUserRole === 'wali' && db.siswa[idx].kelas !== currentWaliKelas) {
        alert(`Anda tidak dapat menghapus siswa Kelas ${db.siswa[idx].kelas}.`);
        return;
    }
    if (confirm(`Hapus permanen data siswa "${db.siswa[idx].nama}" (Kelas ${db.siswa[idx].kelas})?`)) {
        const targetSiswa = db.siswa[idx];
        const relKey = getSiswaRelationKey(targetSiswa);
        db.siswa.splice(idx, 1);
        if (Array.isArray(db.nilai)) {
            db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, targetSiswa));
        }
        if (db.absensiBulanan && relKey) {
            Object.keys(db.absensiBulanan).forEach(bln => {
                if (db.absensiBulanan[bln]?.[relKey]) {
                    delete db.absensiBulanan[bln][relKey];
                }
            });
        }
        getSelectedSiswa();
        saveDB(() => {
            renderView();
        });
    }
}

function changeSiswaIndex(idx) {
    const parsedIdx = parseInt(idx);
    if (!isNaN(parsedIdx) && parsedIdx >= 0 && db.siswa[parsedIdx]) {
        currentSiswaIndex = parsedIdx;
        currentSiswaUid = db.siswa[parsedIdx].uid;
    }
    renderView();
}

function getNilaiDetails(nilaiVal) {
    if (nilaiVal === '' || nilaiVal === null || isNaN(nilaiVal)) {
        return { predikat: '-', capaian: '-', rekomendasi: '-' };
    }

    const val = parseFloat(nilaiVal);
    let predikat = '';
    let capaian = '';
    let rekomendasi = '';

    if (val === 100) predikat = 'A+';
    else if (val >= 93) predikat = 'A';
    else if (val >= 80) predikat = 'B';
    else if (val >= 70) predikat = 'C';
    else if (val >= 60) predikat = 'D';
    else predikat = 'E';

    if (predikat === 'A+' || predikat === 'A') {
        capaian = 'Menunjukkan penguasaan kompetensi yang sangat baik dan sempurna dalam memahami materi.';
        rekomendasi = 'Luar biasa! Pertahankan prestasi gemilang ini dan terus kembangkan potensi diri.';
    } else if (predikat === 'B') {
        capaian = 'Menunjukkan penguasaan kompetensi yang baik dalam memahami materi pembelajaran.';
        rekomendasi = 'Tingkat pemahaman materi baik, disarankan mempertahankan dan meningkatkan prestasimu.';
    } else if (predikat === 'C' || predikat === 'D') {
        capaian = 'Menunjukkan penguasaan kompetensi yang cukup namun membutuhkan latihan ekstra.';
        rekomendasi = 'Tingkat pemahaman materi Cukup/Kurang baik, disarankan bimbingan ekstra untuk meningkatkan lagi prestasimu.';
    } else {
        capaian = 'Belum mencapai ketuntasan kompetensi minimal yang diharapkan.';
        rekomendasi = 'Sangat memerlukan bimbingan ekstra dari guru dan perhatian serta pendampingan penuh di rumah.';
    }

    return { predikat, capaian, rekomendasi };
}

// === EVALUASI & REDAKSI OTOMATIS RATA-RATA KESELURUHAN MAPEL (JENJANG SMP) ===
function getOverallAverageDetails(avgVal) {
    if (avgVal === '' || avgVal === null || isNaN(avgVal)) {
        return {
            predikat: '-',
            keterangan: '-',
            catatan: 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.'
        };
    }

    const val = parseFloat(avgVal);

    if (val >= 90) {
        return {
            predikat: 'A',
            keterangan: 'Sangat Baik',
            catatan: 'Ananda menunjukkan penguasaan kompetensi yang sangat baik secara menyeluruh pada seluruh mata pelajaran. Ananda konsisten melampaui kriteria ketercapaian tujuan pembelajaran, aktif dalam proses belajar, serta mampu menerapkan pemahaman konsep dengan sangat optimal. Pertahankan prestasi gemilang ini dan terus kembangkan potensi diri di masa mendatang.'
        };
    } else if (val >= 81) {
        return {
            predikat: 'B',
            keterangan: 'Baik',
            catatan: 'Ananda menunjukkan penguasaan kompetensi yang baik pada sebagian besar mata pelajaran. Ananda telah memenuhi kriteria ketercapaian tujuan pembelajaran dengan stabil dan mampu mengikuti kegiatan belajar secara positif. Terus tingkatkan ketelitian dan motivasi belajar agar dapat meraih hasil yang lebih maksimal.'
        };
    } else if (val >= 75) {
        return {
            predikat: 'C',
            keterangan: 'Cukup',
            catatan: 'Ananda menunjukkan penguasaan kompetensi yang cukup pada keseluruhan mata pelajaran. Ananda telah mencapai batas minimal ketercapaian tujuan pembelajaran, namun masih memerlukan peningkatan konsistensi dan pemahaman materi pada beberapa mata pelajaran tertentu. Diharapkan lebih aktif bertanya dan memperbanyak latihan mandiri.'
        };
    } else if (val >= 50) {
        return {
            predikat: 'D',
            keterangan: 'Kurang',
            catatan: 'Ananda menunjukkan penguasaan kompetensi yang masih kurang pada sebagian besar mata pelajaran dan belum mencapai kriteria ketercapaian tujuan pembelajaran secara optimal. Ananda memerlukan bimbingan intensif, pendampingan belajar secara berkala, serta evaluasi kebiasaan belajar bersama orang tua dan guru.'
        };
    } else {
        return {
            predikat: 'E',
            keterangan: 'Sangat Kurang',
            catatan: 'Ananda menunjukkan penguasaan kompetensi yang sangat kurang pada hampir seluruh mata pelajaran dan belum memenuhi kriteria minimal ketuntasan belajar. Diperlukan perhatian khusus, pendampingan belajar secara intensif dari pihak sekolah dan orang tua, serta program remedial terstruktur untuk mengejar ketertinggalan materi.'
        };
    }
}

// Menghitung ringkasan nilai keseluruhan dari objek mapel (untuk cetak & impor Excel/CSV)
function computeMapelSummaryFromObj(mapelObj) {
    const allMapel = [...MAPEL_KOLOM_A, ...MAPEL_KOLOM_B];
    let total = 0;
    let count = 0;

    allMapel.forEach(m => {
        const val = mapelObj?.[m]?.nilai;
        if (val !== '' && val !== null && val !== undefined && !isNaN(val)) {
            total += parseFloat(val);
            count++;
        }
    });

    if (count === 0) {
        return {
            total: 0,
            count: 0,
            rataRata: '',
            predikat: '-',
            keterangan: '-',
            catatan: 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.'
        };
    }

    const rataRata = parseFloat((total / count).toFixed(2));
    const overall = getOverallAverageDetails(rataRata);

    return {
        total,
        count,
        rataRata,
        predikat: overall.predikat,
        keterangan: overall.keterangan,
        catatan: overall.catatan
    };
}

// Memperbarui ringkasan total nilai, rata-rata keseluruhan & catatan wali kelas otomatis di editor
function recalculateAllMapelSummary(autoUpdateCatatan = true) {
    const allMapel = [...MAPEL_KOLOM_A, ...MAPEL_KOLOM_B];
    let total = 0;
    let count = 0;

    allMapel.forEach(m => {
        const el = document.getElementById(`input-nilai-${m}`);
        if (el && el.value !== '' && !isNaN(el.value)) {
            total += parseFloat(el.value);
            count++;
        }
    });

    const rataRata = count > 0 ? parseFloat((total / count).toFixed(2)) : '';
    const overall = getOverallAverageDetails(rataRata);

    const elTotal = document.getElementById('summary-total-nilai');
    const elAvg = document.getElementById('summary-rata-rata');
    const elPred = document.getElementById('summary-predikat-keseluruhan');

    if (elTotal) elTotal.innerText = count > 0 ? total : '-';
    if (elAvg) elAvg.innerText = count > 0 ? rataRata : '-';
    if (elPred) {
        elPred.innerText = count > 0 ? `${overall.predikat} (${overall.keterangan})` : '-';
    }

    if (autoUpdateCatatan && count > 0) {
        const catatanEl = document.getElementById('catatan-guru');
        if (catatanEl) {
            catatanEl.value = overall.catatan;
        }
    }

    return { total, count, rataRata, ...overall };
}

function terapkanCatatanOtomatis() {
    const summary = recalculateAllMapelSummary(true);
    if (summary.count === 0) {
        alert('Belum ada nilai mata pelajaran yang terisi untuk menghasilkan catatan otomatis.');
        return;
    }
    alert(`Catatan Wali Kelas berhasil diperbarui otomatis sesuai Rata-Rata ${summary.rataRata} (Predikat ${summary.predikat} - ${summary.keterangan})!`);
}

// === KALKULATOR RATA-RATA OTOMATIS MAPEL (3x UH + UTS + UAS) ===
function updateRowCalc(mapelKey, skipSummary = false) {
    const parseVal = (id) => {
        const el = document.getElementById(id);
        if (!el || el.value === '' || isNaN(el.value)) return null;
        return parseFloat(el.value);
    };

    const uh1 = parseVal(`input-uh1-${mapelKey}`);
    const uh2 = parseVal(`input-uh2-${mapelKey}`);
    const uh3 = parseVal(`input-uh3-${mapelKey}`);
    const uts = parseVal(`input-uts-${mapelKey}`);
    const uas = parseVal(`input-uas-${mapelKey}`);

    const validValues = [uh1, uh2, uh3, uts, uas].filter(v => v !== null);

    let avgStr = '-';
    if (validValues.length > 0) {
        const sum = validValues.reduce((a, b) => a + b, 0);
        const avg = Math.round(sum / validValues.length);
        avgStr = avg;
    }

    const avgEl = document.getElementById(`input-nilai-${mapelKey}`);
    if (avgEl) {
        avgEl.value = avgStr === '-' ? '' : avgStr;
    }

    const details = getNilaiDetails(avgStr === '-' ? '' : avgStr);
    const predEl = document.getElementById(`predikat-${mapelKey}`);
    const capEl = document.getElementById(`capaian-${mapelKey}`);
    const rekEl = document.getElementById(`rekomendasi-${mapelKey}`);

    if (predEl) predEl.innerText = details.predikat;
    if (capEl) capEl.innerText = details.capaian;
    if (rekEl) rekEl.innerText = details.rekomendasi;

    if (!skipSummary) {
        recalculateAllMapelSummary(true);
    }
}

function loadRaporEditor() {
    const siswa = getSelectedSiswa();
    if (!siswa) return `<p class="text-slate-400 p-4 text-center">Data siswa tidak ditemukan untuk kelas ini.</p>`;

    if (!Array.isArray(db.nilai)) db.nilai = [];
    let nilaiData = db.nilai.find(n => isNilaiMatchSiswa(n, siswa));
    const relKey = getSiswaRelationKey(siswa);

    if (!nilaiData) {
        nilaiData = { 
            nisn: relKey,
            siswaUid: siswa.uid,
            mapel: {},
            ekstra: [
                { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
                { nama: 'PMR / UKS', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan dan kesehatan yang baik' },
                { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
            ],
            absensi: { sakit: '0', izin: '0', alpa: '0' },
            catatan: 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.',
            keputusan: siswa.kelas === 'IX' ? 'Lulus' : 'Naik Kelas'
        };
        MAPEL_KOLOM_A.forEach(m => { nilaiData.mapel[m] = { kkm: 75, uh1: '', uh2: '', uh3: '', uts: '', uas: '', nilai: '' }; });
        MAPEL_KOLOM_B.forEach(m => { nilaiData.mapel[m] = { kkm: 75, uh1: '', uh2: '', uh3: '', uts: '', uas: '', nilai: '' }; });
        db.nilai.push(nilaiData);
    } else if (!nilaiData.siswaUid) {
        nilaiData.siswaUid = siswa.uid;
    }

    const summaryInit = computeMapelSummaryFromObj(nilaiData.mapel);

    if (!Array.isArray(nilaiData.ekstra)) {
        nilaiData.ekstra = [
            { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
            { nama: 'PMR / UKS', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan dan kesehatan yang baik' },
            { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
        ];
    }
    if (!nilaiData.absensi) nilaiData.absensi = { sakit: '0', izin: '0', alpa: '0' };
    if (!nilaiData.catatan) {
        nilaiData.catatan = summaryInit.count > 0 ? summaryInit.catatan : 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.';
    }
    if (!nilaiData.keputusan) nilaiData.keputusan = siswa.kelas === 'IX' ? 'Lulus' : 'Naik Kelas';

    const rank = getSiswaRank(siswa);
    const isGenap = db.sekolah.semester.includes('2') || db.sekolah.semester.toLowerCase().includes('genap');

    const btnCetakRapor = currentUserRole === 'admin'
        ? `<button type="button" onclick="printRaporF4()" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak Rapor (F4)
           </button>`
        : `<span class="px-3 py-1.5 bg-slate-800 text-slate-400 text-xs rounded-lg border border-slate-700">Pencetakan oleh Admin Sekolah</span>`;

    const renderTableMapel = (listMapelKey) => listMapelKey.map((m, idx) => {
        const item = (nilaiData.mapel && nilaiData.mapel[m]) ? nilaiData.mapel[m] : { kkm: 75, uh1: '', uh2: '', uh3: '', uts: '', uas: '', nilai: '' };
        const details = getNilaiDetails(item.nilai);
        return `
            <tr>
                <td class="p-2 border border-slate-800 text-center font-bold text-slate-400">${idx + 1}</td>
                <td class="p-2 border border-slate-800 font-semibold text-white">${m}</td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uh1-${m}" value="${item.uh1 ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-slate-200">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uh2-${m}" value="${item.uh2 ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-slate-200">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uh3-${m}" value="${item.uh3 ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-slate-200">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uts-${m}" value="${item.uts ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-blue-300 font-semibold">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uas-${m}" value="${item.uas ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-indigo-300 font-semibold">
                </td>
                <td class="p-2 border border-slate-800 text-center bg-slate-900/60">
                    <input type="number" id="input-nilai-${m}" value="${item.nilai ?? ''}" readonly class="w-12 text-center py-1 rounded bg-slate-950 border border-amber-500/50 text-amber-300 font-black cursor-not-allowed">
                </td>
                <td class="p-2 border border-slate-800 text-center font-bold text-blue-400" id="predikat-${m}">${details.predikat}</td>
                <td class="p-2 border border-slate-800 text-slate-300 text-[11px]" id="capaian-${m}">${details.capaian}</td>
                <td class="p-2 border border-slate-800 text-slate-400 text-[11px]" id="rekomendasi-${m}">${details.rekomendasi}</td>
            </tr>
        `;
    }).join('');

    return `
        <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <div class="flex items-center gap-3">
                <span class="text-xs text-slate-300 font-bold">Aksi Rapor: ${siswa.nama}</span>
                <span class="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-black flex items-center gap-1.5">
                    <i data-lucide="trophy" class="w-3.5 h-3.5"></i> Peringkat Kelas: ${rank}
                </span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="saveRaporNilai()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                    <i data-lucide="save" class="w-3.5 h-3.5"></i> Simpan
                </button>
                <button type="button" onclick="focusEditNilai()" class="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                    <i data-lucide="edit-2" class="w-3.5 h-3.5"></i> Edit
                </button>
                <button type="button" onclick="deleteRaporNilai()" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Hapus
                </button>
                ${btnCetakRapor}
            </div>
        </div>

        <div class="p-4 bg-slate-900/90 rounded-xl border border-slate-800 text-xs">
            <div class="flex items-center gap-4">
                <img src="${db.sekolah.logoUrl}" class="h-16 w-auto object-contain">
                <div>
                    <p class="font-bold text-white text-sm uppercase">${db.sekolah.pemerintahYayasan}</p>
                    <p class="font-black text-blue-400 text-lg uppercase">${db.sekolah.namaSekolah}</p>
                    <p class="text-slate-400">${db.sekolah.alamat} | ${db.sekolah.kodePosTelp}</p>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-slate-900/40 p-3 rounded-xl border border-slate-800">
            <div><span class="text-slate-400">Nama Siswa:</span> <p class="font-bold text-white">${siswa.nama}</p></div>
            <div><span class="text-slate-400">NIS / NISN:</span> <p class="font-bold text-white">${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}</p></div>
            <div><span class="text-slate-400">Kelas / Sem:</span> <p class="font-bold text-white">Kelas ${siswa.kelas} / ${db.sekolah.semester}</p></div>
            <div><span class="text-slate-400">Tahun Ajaran:</span> <p class="font-bold text-white">${db.sekolah.tahunAjaran}</p></div>
        </div>

        <div class="space-y-4">
            <h3 class="text-sm font-bold text-blue-400 border-b border-slate-700 pb-1">PENILAIAN AKADEMIK & EKSTRAKURIKULER</h3>
            
            <div class="overflow-x-auto">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kelompok A : Mata Pelajaran Utama</p>
                <table class="w-full text-left text-xs text-slate-300 border-collapse">
                    <thead class="bg-slate-900 text-slate-400 uppercase text-[10px]">
                        <tr>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">No</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Mata Pelajaran</th>
                            <th class="p-1 border border-slate-700 text-center" colspan="3">Ulangan Harian</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UTS (MID)</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UAS</th>
                            <th class="p-2 border border-slate-700 text-center text-amber-400 font-black" rowspan="2">Rata2 (Rapor)</th>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">Predikat</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Capaian Kompetensi</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Rekomendasi Deskripsi</th>
                        </tr>
                        <tr>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 1</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 2</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 3</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800">
                        ${renderTableMapel(MAPEL_KOLOM_A)}
                    </tbody>
                </table>
            </div>

            <div class="overflow-x-auto pt-2">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kelompok B : Muatan Lokal, Seni & Prakarya</p>
                <table class="w-full text-left text-xs text-slate-300 border-collapse">
                    <thead class="bg-slate-900 text-slate-400 uppercase text-[10px]">
                        <tr>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">No</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Mata Pelajaran</th>
                            <th class="p-1 border border-slate-700 text-center" colspan="3">Ulangan Harian</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UTS (MID)</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UAS</th>
                            <th class="p-2 border border-slate-700 text-center text-amber-400 font-black" rowspan="2">Rata2 (Rapor)</th>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">Predikat</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Capaian Kompetensi</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Rekomendasi Deskripsi</th>
                        </tr>
                        <tr>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 1</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 2</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 3</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800">
                        ${renderTableMapel(MAPEL_KOLOM_B)}
                    </tbody>
                </table>
            </div>

            <!-- RINGKASAN TOTAL NILAI & RATA-RATA KESELURUHAN MAPEL -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-gradient-to-r from-blue-950/60 to-slate-900/90 p-3.5 rounded-xl border border-blue-500/30 text-xs">
                <div class="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                    <span class="text-slate-400 text-[11px] block">Jumlah Total Nilai Rapor</span>
                    <span id="summary-total-nilai" class="text-lg font-black text-white">${summaryInit.count > 0 ? summaryInit.total : '-'}</span>
                </div>
                <div class="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                    <span class="text-slate-400 text-[11px] block">Nilai Rata-Rata Keseluruhan Mapel</span>
                    <span id="summary-rata-rata" class="text-lg font-black text-amber-400">${summaryInit.count > 0 ? summaryInit.rataRata : '-'}</span>
                </div>
                <div class="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                    <span class="text-slate-400 text-[11px] block">Predikat Rata-Rata Keseluruhan</span>
                    <span id="summary-predikat-keseluruhan" class="text-sm font-extrabold text-emerald-400 mt-1 block">${summaryInit.count > 0 ? `${summaryInit.predikat} (${summaryInit.keterangan})` : '-'}</span>
                </div>
            </div>

            <div class="pt-2">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kelompok C : Ekstrakurikuler</p>
                <table class="w-full text-left text-xs text-slate-300 border-collapse">
                    <thead class="bg-slate-900 text-slate-400 uppercase">
                        <tr>
                            <th class="p-2 border border-slate-700 w-10 text-center">No</th>
                            <th class="p-2 border border-slate-700 w-48">Kegiatan Ekstrakurikuler</th>
                            <th class="p-2 border border-slate-700 w-24 text-center">Predikat</th>
                            <th class="p-2 border border-slate-700">Keterangan / Catatan Kegiatan</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800">
                        ${nilaiData.ekstra.map((e, idx) => `
                            <tr>
                                <td class="p-2 border border-slate-800 text-center">${idx + 1}</td>
                                <td class="p-2 border border-slate-800 font-medium text-white">
                                    <input type="text" id="ekstra-nama-${idx}" value="${e.nama}" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs">
                                </td>
                                <td class="p-2 border border-slate-800 text-center">
                                    <select id="ekstra-predikat-${idx}" class="px-2 py-1 bg-slate-900 border border-slate-700 rounded font-bold text-blue-400 text-xs">
                                        <option value="A" ${e.predikat === 'A' ? 'selected' : ''}>A (Sangat Baik)</option>
                                        <option value="B" ${e.predikat === 'B' ? 'selected' : ''}>B (Baik)</option>
                                        <option value="C" ${e.predikat === 'C' ? 'selected' : ''}>C (Cukup)</option>
                                        <option value="D" ${e.predikat === 'D' ? 'selected' : ''}>D (Kurang)</option>
                                    </select>
                                </td>
                                <td class="p-2 border border-slate-800">
                                    <input type="text" id="ekstra-ket-${idx}" value="${e.ket}" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-300">
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="pt-2">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kelompok D : Ketidakhadiran (Absensi)</p>
                <div class="grid grid-cols-3 gap-4 max-w-md bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <div>
                        <label class="block text-slate-400 mb-1">Sakit (Hari)</label>
                        <input type="number" id="abs-sakit" value="${nilaiData.absensi.sakit}" min="0" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-center text-white font-bold">
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Izin (Hari)</label>
                        <input type="number" id="abs-izin" value="${nilaiData.absensi.izin}" min="0" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-center text-white font-bold">
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Tanpa Keterangan</label>
                        <input type="number" id="abs-alpa" value="${nilaiData.absensi.alpa}" min="0" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-center text-white font-bold">
                    </div>
                </div>
            </div>

            <div class="pt-2">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <p class="text-xs font-bold text-slate-200 uppercase">Kelompok E : Catatan Wali Kelas / Guru (Otomatis Sesuai Rata-Rata Nilai)</p>
                    <button type="button" onclick="terapkanCatatanOtomatis()" class="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded-lg flex items-center gap-1">
                        <i data-lucide="sparkles" class="w-3 h-3"></i> Perbarui Redaksi Otomatis
                    </button>
                </div>
                <textarea id="catatan-guru" rows="3" class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs leading-relaxed focus:outline-none focus:border-blue-500">${nilaiData.catatan}</textarea>
            </div>

            ${isGenap ? `
                <div class="pt-2">
                    <p class="text-xs font-bold text-amber-400 mb-2 uppercase">Keputusan Akhir Tahun Ajaran</p>
                    <div class="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center gap-4">
                        <span class="text-xs font-semibold text-slate-200">Berdasarkan pencapaian seluruh kompetensi, peserta didik dinyatakan:</span>
                        <select id="keputusan-sekolah" class="px-4 py-2 bg-slate-900 border border-amber-500 rounded-xl text-amber-300 font-extrabold text-xs">
                            <option value="Naik Kelas" ${nilaiData.keputusan === 'Naik Kelas' ? 'selected' : ''}>NAIK KELAS</option>
                            <option value="Tinggal Kelas" ${nilaiData.keputusan === 'Tinggal Kelas' ? 'selected' : ''}>TINGGAL KELAS</option>
                            <option value="Lulus" ${nilaiData.keputusan === 'Lulus' ? 'selected' : ''}>LULUS (Khusus Kelas IX)</option>
                        </select>
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function focusEditNilai() {
    const firstInput = document.getElementById(`input-uh1-${MAPEL_KOLOM_A[0]}`);
    if (firstInput) {
        firstInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInput.focus();
        firstInput.select();
    }
}

function saveRaporNilai() {
    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Pilih peserta didik terlebih dahulu!");
        return;
    }
    if (currentUserRole === 'wali' && siswa.kelas !== currentWaliKelas) {
        alert(`Akses dikunci! Anda hanya dapat menyimpan nilai siswa Kelas ${currentWaliKelas}.`);
        return;
    }

    if (!Array.isArray(db.nilai)) db.nilai = [];
    db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, siswa));

    const nilaiObj = {
        nisn: getSiswaRelationKey(siswa),
        siswaUid: siswa.uid,
        mapel: {},
        ekstra: [],
        absensi: {},
        catatan: '',
        keputusan: siswa.kelas === 'IX' ? 'Lulus' : 'Naik Kelas'
    };

    const targetMapel = [...MAPEL_KOLOM_A, ...MAPEL_KOLOM_B];

    targetMapel.forEach(m => {
        updateRowCalc(m, true);
        const parseVal = (id) => {
            const el = document.getElementById(id);
            if (!el || el.value === '' || isNaN(el.value)) return '';
            return parseFloat(el.value);
        };

        const uh1 = parseVal(`input-uh1-${m}`);
        const uh2 = parseVal(`input-uh2-${m}`);
        const uh3 = parseVal(`input-uh3-${m}`);
        const uts = parseVal(`input-uts-${m}`);
        const uas = parseVal(`input-uas-${m}`);

        const avgEl = document.getElementById(`input-nilai-${m}`);
        const avgVal = (avgEl && avgEl.value !== '') ? parseFloat(avgEl.value) : '';

        nilaiObj.mapel[m] = {
            kkm: 75,
            uh1: uh1,
            uh2: uh2,
            uh3: uh3,
            uts: uts,
            uas: uas,
            nilai: avgVal
        };
    });

    const summary = computeMapelSummaryFromObj(nilaiObj.mapel);
    nilaiObj.totalNilai = summary.total;
    nilaiObj.rataRata = summary.rataRata;
    nilaiObj.predikatKeseluruhan = summary.predikat;

    nilaiObj.ekstra = [0, 1, 2].map(idx => ({
        nama: document.getElementById(`ekstra-nama-${idx}`)?.value || '',
        predikat: document.getElementById(`ekstra-predikat-${idx}`)?.value || 'A',
        ket: document.getElementById(`ekstra-ket-${idx}`)?.value || ''
    }));

    nilaiObj.absensi = {
        sakit: document.getElementById('abs-sakit')?.value || '0',
        izin: document.getElementById('abs-izin')?.value || '0',
        alpa: document.getElementById('abs-alpa')?.value || '0'
    };

    const catatanInput = document.getElementById('catatan-guru')?.value.trim() || '';
    nilaiObj.catatan = catatanInput || summary.catatan;

    const kepEl = document.getElementById('keputusan-sekolah');
    if (kepEl) nilaiObj.keputusan = kepEl.value;

    db.nilai.push(nilaiObj);

    saveDB(() => {
        alert(`Nilai Rapor siswa ${siswa.nama} berhasil disimpan & terkirim ke Admin!`);
        renderView();
    });
}

function resetRaporNilai() {
    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Pilih peserta didik terlebih dahulu!");
        return;
    }

    if (confirm(`Reset seluruh data nilai untuk ${siswa.nama}?`)) {
        if (!Array.isArray(db.nilai)) db.nilai = [];
        db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, siswa));
        saveDB(() => {
            alert(`Data nilai ${siswa.nama} berhasil di-reset!`);
            renderView();
        });
    }
}

function deleteRaporNilai() {
    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Pilih peserta didik terlebih dahulu!");
        return;
    }

    if (confirm(`Hapus permanen data nilai rapor milik ${siswa.nama}?`)) {
        if (!Array.isArray(db.nilai)) db.nilai = [];
        db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, siswa));
        saveDB(() => {
            alert(`Data nilai rapor ${siswa.nama} berhasil dihapus!`);
            renderView();
        });
    }
}

// === FUNGSI CETAK RAPOR SMP F4 (215mm x 330mm) ===
function printRaporF4() {
    if (currentUserRole === 'wali') {
        alert("Pencetakan Rapor dialokasikan khusus untuk Akun Admin Sekolah.");
        return;
    }

    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Data siswa tidak ditemukan.");
        return;
    }

    const wali = db.wali.find(w => w.kelas === siswa.kelas) || { nama: '................', nip: '................' };
    const namaOrtuWali = getNamaOrtuWaliRapor(siswa);
    const ttdOrtuWaliHTML = namaOrtuWali
        ? `<strong><u>${namaOrtuWali}</u></strong>`
        : `<strong>( ..................................... )</strong>`;

    const nilaiObj = db.nilai.find(n => isNilaiMatchSiswa(n, siswa)) || { mapel: {}, ekstra: [], absensi: {}, catatan: '', keputusan: 'Naik Kelas' };
    const summaryCetak = computeMapelSummaryFromObj(nilaiObj.mapel);
    const catatanFinalCetak = (nilaiObj.catatan && nilaiObj.catatan.trim() !== '')
        ? nilaiObj.catatan
        : summaryCetak.catatan;
    const isGenap = db.sekolah.semester.includes('2') || db.sekolah.semester.toLowerCase().includes('genap');

    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    printWin.document.write(`
        <html>
        <head>
            <title>Rapor ${siswa.nama} - Kelas ${siswa.kelas}</title>
            <style>
                @page {
                    size: 215mm 330mm;
                    margin: 10mm 12.7mm;
                }
                html, body {
                    width: 100%;
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Times New Roman', Times, serif;
                    font-size: 10pt;
                    line-height: 1.25;
                    color: #000;
                }
                .kop-table { width: 100%; border-bottom: 2px solid #000; padding-bottom: 5px; margin-bottom: 8px; }
                .bio-table { width: 100%; margin-bottom: 8px; font-size: 9.5pt; border-collapse: collapse; }
                .bio-table td { padding: 1.5px 3px; vertical-align: top; }
                table.data-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
                table.data-table th {
                    border: 1px solid #000;
                    padding: 4px 5px;
                    font-size: 9pt;
                    background-color: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                }
                table.data-table td {
                    border: 1px solid #000;
                    padding: 3.5px 5px;
                    font-size: 8.5pt;
                    line-height: 1.25;
                    vertical-align: middle;
                    height: 31px;
                }
                table.summary-table td {
                    height: auto !important;
                    padding: 4.5px 6px !important;
                    background-color: #fafafa;
                }
                .title-sec {
                    font-weight: bold;
                    font-size: 9.5pt;
                    margin-top: 6px;
                    margin-bottom: 3px;
                    text-transform: uppercase;
                }
                .box-catatan {
                    border: 1px solid #000;
                    padding: 8px;
                    min-height: 60px;
                    font-size: 9.5pt;
                    line-height: 1.35;
                    margin-bottom: 8px;
                    text-align: justify;
                }
                .ttd-grid {
                    width: 100%;
                    margin-top: 22px;
                    text-align: center;
                    font-size: 9.5pt;
                    line-height: 1.3;
                    page-break-inside: avoid;
                }
                .ttd-grid td { vertical-align: top; }
            </style>
        </head>
        <body onload="window.print()">
            <table class="kop-table">
                <tr>
                    <td width="13%" style="text-align: center; vertical-align: middle;">
                        <img src="${db.sekolah.logoUrl}" style="height: 56px; width: auto;" onerror="this.style.display='none'">
                    </td>
                    <td style="text-align: center; vertical-align: middle;">
                        <div style="font-size: 11pt; font-weight: bold; text-transform: uppercase;">${db.sekolah.pemerintahYayasan}</div>
                        <div style="font-size: 14pt; font-weight: bold; text-transform: uppercase; margin: 1px 0;">${db.sekolah.namaSekolah}</div>
                        <div style="font-size: 8.5pt;">${db.sekolah.alamat} | Kode Pos: ${db.sekolah.kodePosTelp}</div>
                    </td>
                    <td width="13%"></td>
                </tr>
            </table>

            <div style="text-align: center; font-weight: bold; font-size: 11pt; text-transform: uppercase; margin-bottom: 8px;">
                LAPORAN HASIL PENCAPAIAN KOMPETENSI PESERTA DIDIK
            </div>

            <table class="bio-table">
                <tr>
                    <td width="18%">Nama Peserta Didik</td><td width="2%">:</td><td width="42%" style="font-weight:bold; text-transform: uppercase;">${siswa.nama}</td>
                    <td width="14%">Kelas</td><td width="2%">:</td><td width="22%">Kelas ${siswa.kelas}</td>
                </tr>
                <tr>
                    <td>NIS / NISN</td><td>:</td><td>${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}</td>
                    <td>Semester</td><td>:</td><td>${db.sekolah.semester}</td>
                </tr>
                <tr>
                    <td>Nama Sekolah</td><td>:</td><td>${db.sekolah.namaSekolah}</td>
                    <td>Tahun Ajaran</td><td>:</td><td>${db.sekolah.tahunAjaran}</td>
                </tr>
            </table>

            <div class="title-sec">A. MATA PELAJARAN UTAMA</div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th width="4%">No</th>
                        <th width="23%">Mata Pelajaran</th>
                        <th width="6%">Nilai</th>
                        <th width="6%">Predik</th>
                        <th>Capaian Kompetensi & Rekomendasi Deskripsi</th>
                    </tr>
                </thead>
                <tbody>
                    ${MAPEL_KOLOM_A.map((m, i) => {
                        const valObj = (nilaiObj.mapel && nilaiObj.mapel[m]) ? nilaiObj.mapel[m] : { nilai: '' };
                        const d = getNilaiDetails(valObj.nilai);
                        return `
                            <tr>
                                <td style="text-align:center;">${i + 1}</td>
                                <td>${m}</td>
                                <td style="text-align:center; font-weight:bold;">${valObj.nilai !== undefined && valObj.nilai !== '' ? valObj.nilai : '-'}</td>
                                <td style="text-align:center; font-weight:bold;">${d.predikat}</td>
                                <td><strong>${d.capaian}</strong><br>${d.rekomendasi}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>

            <div class="title-sec">B. MUATAN LOKAL, SENI & PRAKARYA</div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th width="4%">No</th>
                        <th width="23%">Mata Pelajaran</th>
                        <th width="6%">Nilai</th>
                        <th width="6%">Predik</th>
                        <th>Capaian Kompetensi & Rekomendasi Deskripsi</th>
                    </tr>
                </thead>
                <tbody>
                    ${MAPEL_KOLOM_B.map((m, i) => {
                        const valObj = (nilaiObj.mapel && nilaiObj.mapel[m]) ? nilaiObj.mapel[m] : { nilai: '' };
                        const d = getNilaiDetails(valObj.nilai);
                        return `
                            <tr>
                                <td style="text-align:center;">${i + 1}</td>
                                <td>${m}</td>
                                <td style="text-align:center; font-weight:bold;">${valObj.nilai !== undefined && valObj.nilai !== '' ? valObj.nilai : '-'}</td>
                                <td style="text-align:center; font-weight:bold;">${d.predikat}</td>
                                <td><strong>${d.capaian}</strong><br>${d.rekomendasi}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>

            <table class="data-table summary-table">
                <tbody>
                    <tr>
                        <td width="27%" style="font-weight:bold;">JUMLAH TOTAL NILAI</td>
                        <td width="6%" style="text-align:center; font-weight:bold;">${summaryCetak.count > 0 ? summaryCetak.total : '-'}</td>
                        <td width="30%" style="font-weight:bold; text-align:right;">RATA-RATA KESELURUHAN MAPEL</td>
                        <td width="10%" style="text-align:center; font-weight:bold;">${summaryCetak.count > 0 ? summaryCetak.rataRata : '-'}</td>
                        <td style="text-align:center; font-weight:bold;">Predikat: ${summaryCetak.count > 0 ? `${summaryCetak.predikat} (${summaryCetak.keterangan})` : '-'}</td>
                    </tr>
                </tbody>
            </table>

            <!-- HALAMAN 2: EKSTRAKURIKULER, KETIDAKHADIRAN, CATATAN WALI KELAS, KEPUTUSAN & TTD -->
            <div style="page-break-before: always; padding-top: 4mm;">
                <div class="title-sec">C. EKSTRAKURIKULER</div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th width="4%">No</th>
                            <th width="34%">Kegiatan Ekstrakurikuler</th>
                            <th width="10%">Predikat</th>
                            <th>Keterangan</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${(nilaiObj.ekstra || []).map((e, i) => `
                            <tr>
                                <td style="text-align:center;">${i + 1}</td>
                                <td>${e.nama || '-'}</td>
                                <td style="text-align:center; font-weight:bold;">${e.predikat || '-'}</td>
                                <td>${e.ket || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div style="display: flex; gap: 12px; width: 100%; margin-top: 8px; page-break-inside: avoid;">
                    <div style="width: 36%;">
                        <div class="title-sec">D. KETIDAKHADIRAN</div>
                        <table class="data-table">
                            <tr><td>Sakit</td><td style="text-align:center; font-weight:bold; width: 35%;">${nilaiObj.absensi?.sakit || 0} hari</td></tr>
                            <tr><td>Izin</td><td style="text-align:center; font-weight:bold;">${nilaiObj.absensi?.izin || 0} hari</td></tr>
                            <tr><td>Tanpa Keterangan</td><td style="text-align:center; font-weight:bold;">${nilaiObj.absensi?.alpa || 0} hari</td></tr>
                        </table>
                    </div>
                    <div style="width: 64%;">
                        <div class="title-sec">E. CATATAN WALI KELAS</div>
                        <div class="box-catatan">
                            ${catatanFinalCetak}
                        </div>
                    </div>
                </div>

                ${isGenap ? `
                    <div style="border: 1px solid #000; padding: 6px; font-weight: bold; text-align: center; margin-top: 6px; font-size: 9.5pt; background-color: #f9f9f9;">
                        KEPUTUSAN: Berdasarkan pencapaian hasil belajar, peserta didik dinyatakan <span style="text-decoration: underline; text-transform: uppercase;">${nilaiObj.keputusan || 'NAIK KELAS'}</span>.
                    </div>
                ` : ''}

                <table class="ttd-grid">
                    <tr>
                        <td style="width: 50%;">
                            Mengetahui,<br>Orang Tua / Wali Peserta Didik
                            <br><br><br><br>
                            ${ttdOrtuWaliHTML}
                        </td>
                        <td style="width: 50%;">
                            ${db.sekolah.tempatTanggalCetak}<br>Wali Kelas ${siswa.kelas}
                            <br><br><br><br>
                            <strong><u>${wali.nama}</u></strong><br>
                            NIP. ${wali.nip}
                        </td>
                    </tr>
                    <tr>
                        <td colspan="2" style="padding-top: 22px;">
                            Mengetahui,<br>Kepala Sekolah
                            <br><br><br><br>
                            <strong><u>${db.sekolah.kepsekNama}</u></strong><br>
                            NIP. ${db.sekolah.kepsekNip}
                        </td>
                    </tr>
                </table>
            </div>
        </body>
        </html>
    `);
    printWin.document.close();
}

// === FITUR ADMINISTRASI KELAS TERPADU (SISWA + NILAI/CETAK + ABSENSI + DOKUMEN) ===
function initAdministrasiData() {
    if (!db) return;
    if (currentUserRole === 'wali') {
        selectedAdmKelas = currentWaliKelas;
        selectedKelasFilter = currentWaliKelas;
    } else {
        selectedKelasFilter = selectedAdmKelas;
    }
    switchAdmSubTab(adminSubTab || 'siswa');
}

function switchAdmSubTab(subTab) {
    adminSubTab = subTab;
    const tabs = ['siswa', 'nilai', 'absensi', 'dokumen'];

    tabs.forEach(t => {
        const btn = document.getElementById(`btn-adm-${t}`);
        const sec = document.getElementById(`sec-adm-${t}`);

        if (btn) {
            btn.className = (t === subTab)
                ? 'adm-sub-btn flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-md transition-all'
                : 'adm-sub-btn flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-900/70 text-slate-400 hover:text-white hover:bg-slate-800 transition-all';
        }
        if (sec) {
            sec.classList.toggle('hidden', t !== subTab);
        }
    });

    const filterEl = document.getElementById('filter-adm-kelas');
    if (filterEl) {
        filterEl.value = selectedAdmKelas;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }

    if (subTab === 'siswa') {
        initSiswaTable();
    } else if (subTab === 'nilai') {
        initCapaianData();
    } else if (subTab === 'absensi') {
        renderAdministrasiAbsensi();
    } else if (subTab === 'dokumen') {
        renderAdministrasiDokumen();
    }

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function setAdmKelasFilter(val) {
    if (currentUserRole === 'wali') {
        selectedAdmKelas = currentWaliKelas;
        selectedKelasFilter = currentWaliKelas;
    } else {
        selectedAdmKelas = val;
        selectedKelasFilter = val;
    }

    const filtered = getActiveFilteredSiswa();
    if (filtered.length > 0) {
        currentSiswaUid = filtered[0].uid;
        currentSiswaIndex = db.siswa.findIndex(s => s.uid === filtered[0].uid);
    } else {
        currentSiswaUid = null;
        currentSiswaIndex = 0;
    }

    switchAdmSubTab(adminSubTab);
}

function handleUploadAdministrasi(e) {
    e.preventDefault();
    if (!db) return;
    if (!Array.isArray(db.administrasi)) db.administrasi = [];

    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (document.getElementById('adm-kelas')?.value || 'VII');
    const kategori = document.getElementById('adm-kategori')?.value || 'Perangkat Pembelajaran';
    const judul = document.getElementById('adm-judul')?.value.trim() || '';
    const catatan = document.getElementById('adm-catatan')?.value.trim() || '-';
    const fileInput = document.getElementById('adm-file');

    if (!judul || !fileInput || !fileInput.files || !fileInput.files[0]) {
        alert('Harap isi judul dokumen dan pilih file PDF/Word/Excel!');
        return;
    }

    const file = fileInput.files[0];
    if (file.size > 2.5 * 1024 * 1024) {
        alert('Ukuran file maksimal 2.5 MB agar sinkronisasi database tetap cepat.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(evt) {
        const waliObj = db.wali.find(w => w.kelas === kelasTarget);
        db.administrasi.unshift({
            id: 'ADM-' + Date.now(),
            kelas: kelasTarget,
            kategori: kategori,
            judul: judul,
            catatan: catatan,
            fileName: file.name,
            fileType: file.type || 'application/octet-stream',
            fileData: evt.target.result,
            pengunggah: currentUserRole === 'wali' ? (waliObj?.nama || `Wali Kelas ${kelasTarget}`) : 'Admin Sekolah',
            tanggal: new Date().toLocaleDateString('id-ID'),
            statusCetak: 'Belum Dicetak'
        });

        saveDB(() => {
            document.getElementById('form-upload-adm')?.reset();
            renderAdministrasiDokumen();
            alert(`Dokumen "${judul}" berhasil diunggah untuk Kelas ${kelasTarget}!`);
        });
    };
    reader.readAsDataURL(file);
}

function renderAdministrasiDokumen() {
    const tbody = document.getElementById('table-body-adm');
    const filterEl = document.getElementById('filter-adm-kelas');
    const formKelasEl = document.getElementById('adm-kelas');

    if (filterEl) {
        filterEl.value = selectedAdmKelas;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }
    if (formKelasEl && currentUserRole === 'wali') {
        formKelasEl.value = currentWaliKelas;
        formKelasEl.disabled = true;
    }

    if (!tbody) return;
    const list = (db.administrasi || []).filter(item =>
        selectedAdmKelas === 'SEMUA' ? true : item.kelas === selectedAdmKelas
    );

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-4 text-center text-slate-500">Belum ada dokumen administrasi yang diunggah.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map((item, idx) => {
        const isPdf = (item.fileName || '').toLowerCase().endsWith('.pdf') || (item.fileType || '').includes('pdf');
        const badgeStatus = item.statusCetak === 'Sudah Dicetak'
            ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Sudah Dicetak</span>`
            : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">Menunggu Print Admin</span>`;

        const adminPrintBtn = currentUserRole === 'admin'
            ? `<button type="button" onclick="printOrDownloadAdm('${item.id}', true)" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded">
                    ${isPdf ? 'Print PDF' : 'Unduh & Print'}
               </button>`
            : '';

        return `
            <tr class="border-b border-slate-800 hover:bg-slate-900/40">
                <td class="p-3">${idx + 1}</td>
                <td class="p-3 font-bold text-blue-400">Kelas ${item.kelas}</td>
                <td class="p-3">
                    <div class="font-bold text-white">${item.judul}</div>
                    <div class="text-[11px] text-slate-400">${item.kategori} • ${item.fileName}</div>
                    <div class="text-[10px] text-slate-500">Catatan: ${item.catatan}</div>
                </td>
                <td class="p-3 text-slate-300">
                    <div>${item.pengunggah}</div>
                    <div class="text-[10px] text-slate-500">${item.tanggal}</div>
                </td>
                <td class="p-3 text-center">${badgeStatus}</td>
                <td class="p-3 text-center space-x-1.5">
                    <button type="button" onclick="printOrDownloadAdm('${item.id}', false)" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded">Unduh</button>
                    ${adminPrintBtn}
                    <button type="button" onclick="deleteAdmDokumen('${item.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs rounded">Hapus</button>
                </td>
            </tr>
        `;
    }).join('');
}

function printOrDownloadAdm(id, markPrinted) {
    const item = (db.administrasi || []).find(x => x.id === id);
    if (!item || !item.fileData) return;

    if (markPrinted && currentUserRole === 'admin') {
        item.statusCetak = 'Sudah Dicetak';
        saveDB();
        renderAdministrasiDokumen();
    }

    const isPdf = (item.fileName || '').toLowerCase().endsWith('.pdf') || (item.fileType || '').includes('pdf');
    if (markPrinted && isPdf) {
        const win = window.open('', '_blank');
        win.document.write(`
            <html>
            <head><title>Cetak ${item.judul}</title></head>
            <body style="margin:0;">
                <iframe src="${item.fileData}" style="width:100%;height:100vh;border:none;" onload="this.contentWindow.focus();this.contentWindow.print();"></iframe>
            </body>
            </html>
        `);
        win.document.close();
    } else {
        const a = document.createElement('a');
        a.href = item.fileData;
        a.download = item.fileName || 'dokumen-administrasi';
        a.click();
    }
}

function deleteAdmDokumen(id) {
    const idx = (db.administrasi || []).findIndex(x => x.id === id);
    if (idx === -1) return;
    if (currentUserRole === 'wali' && db.administrasi[idx].kelas !== currentWaliKelas) {
        alert('Anda tidak memiliki akses menghapus dokumen kelas lain.');
        return;
    }
    if (confirm('Hapus dokumen administrasi ini?')) {
        db.administrasi.splice(idx, 1);
        saveDB(() => {
            renderAdministrasiDokumen();
        });
    }
}

function changeAbsenBulan(bulan) {
    selectedAbsenBulan = bulan;
    renderAdministrasiAbsensi();
}

function renderAdministrasiAbsensi() {
    const tbody = document.getElementById('table-body-adm-absensi');
    const bulanEl = document.getElementById('adm-absen-bulan');
    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (selectedAdmKelas === 'SEMUA' ? 'VII' : selectedAdmKelas);

    if (bulanEl) bulanEl.value = selectedAbsenBulan;
    if (!tbody) return;

    const siswaKelas = db.siswa.filter(s => s.kelas === kelasTarget);
    if (siswaKelas.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-4 text-center text-slate-500">Belum ada data siswa pada Kelas ${kelasTarget}.</td></tr>`;
        return;
    }

    if (!db.absensiBulanan) db.absensiBulanan = {};
    if (!db.absensiBulanan[selectedAbsenBulan]) db.absensiBulanan[selectedAbsenBulan] = {};

    tbody.innerHTML = siswaKelas.map((s, idx) => {
        const rKey = getSiswaRelationKey(s);
        const rec = db.absensiBulanan[selectedAbsenBulan][rKey] || { sakit: 0, izin: 0, alpa: 0 };
        return `
            <tr class="border-b border-slate-800">
                <td class="p-3">${idx + 1}</td>
                <td class="p-3 font-semibold text-white">${s.nama}</td>
                <td class="p-3 text-slate-400">${formatDisplayId(s.nis)} / ${formatDisplayId(s.nisn)}</td>
                <td class="p-2 text-center">
                    <input type="number" min="0" id="bulanan-s-${s.uid}" value="${rec.sakit || 0}" class="w-16 text-center py-1 rounded bg-slate-900 border border-slate-700 text-white font-bold">
                </td>
                <td class="p-2 text-center">
                    <input type="number" min="0" id="bulanan-i-${s.uid}" value="${rec.izin || 0}" class="w-16 text-center py-1 rounded bg-slate-900 border border-slate-700 text-white font-bold">
                </td>
                <td class="p-2 text-center">
                    <input type="number" min="0" id="bulanan-a-${s.uid}" value="${rec.alpa || 0}" class="w-16 text-center py-1 rounded bg-slate-900 border border-slate-700 text-white font-bold">
                </td>
            </tr>
        `;
    }).join('');
}

function saveAbsensiBulanan(syncToRapor) {
    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (selectedAdmKelas === 'SEMUA' ? 'VII' : selectedAdmKelas);
    const siswaKelas = db.siswa.filter(s => s.kelas === kelasTarget);

    if (!db.absensiBulanan) db.absensiBulanan = {};
    if (!db.absensiBulanan[selectedAbsenBulan]) db.absensiBulanan[selectedAbsenBulan] = {};

    siswaKelas.forEach(s => {
        const rKey = getSiswaRelationKey(s);
        const sakit = parseInt(document.getElementById(`bulanan-s-${s.uid}`)?.value || '0') || 0;
        const izin = parseInt(document.getElementById(`bulanan-i-${s.uid}`)?.value || '0') || 0;
        const alpa = parseInt(document.getElementById(`bulanan-a-${s.uid}`)?.value || '0') || 0;
        db.absensiBulanan[selectedAbsenBulan][rKey] = { sakit, izin, alpa };
    });

    if (syncToRapor) {
        const isGenap = db.sekolah.semester.includes('2') || db.sekolah.semester.toLowerCase().includes('genap');
        const bulanSemester = isGenap
            ? ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni']
            : ['Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

        siswaKelas.forEach(s => {
            const rKey = getSiswaRelationKey(s);
            let totS = 0, totI = 0, totA = 0;
            bulanSemester.forEach(bln => {
                const r = db.absensiBulanan?.[bln]?.[rKey];
                if (r) {
                    totS += parseInt(r.sakit || 0);
                    totI += parseInt(r.izin || 0);
                    totA += parseInt(r.alpa || 0);
                }
            });

            let nilaiObj = db.nilai.find(n => isNilaiMatchSiswa(n, s));
            if (!nilaiObj) {
                nilaiObj = { nisn: rKey, siswaUid: s.uid, mapel: {}, ekstra: [], absensi: {}, catatan: '', keputusan: s.kelas === 'IX' ? 'Lulus' : 'Naik Kelas' };
                db.nilai.push(nilaiObj);
            }
            nilaiObj.absensi = { sakit: String(totS), izin: String(totI), alpa: String(totA) };
        });
    }

    saveDB(() => {
        alert(
            syncToRapor
                ? `Rekap Absensi Bulan ${selectedAbsenBulan} disimpan & total 1 semester berhasil disinkronkan ke Rapor Kelas ${kelasTarget}!`
                : `Rekap Absensi Bulan ${selectedAbsenBulan} untuk Kelas ${kelasTarget} berhasil disimpan!`
        );
    });
}

function printRekapAbsensiBulanan() {
    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (selectedAdmKelas === 'SEMUA' ? 'VII' : selectedAdmKelas);
    const siswaKelas = db.siswa.filter(s => s.kelas === kelasTarget);
    const wali = db.wali.find(w => w.kelas === kelasTarget) || { nama: '................', nip: '................' };

    const rows = siswaKelas.map((s, idx) => {
        const rKey = getSiswaRelationKey(s);
        const rec = db.absensiBulanan?.[selectedAbsenBulan]?.[rKey] || { sakit: 0, izin: 0, alpa: 0 };
        const tot = (parseInt(rec.sakit || 0) + parseInt(rec.izin || 0) + parseInt(rec.alpa || 0));
        return `
            <tr>
                <td style="text-align:center;">${idx + 1}</td>
                <td>${s.nama}</td>
                <td style="text-align:center;">${formatDisplayId(s.nis)}</td>
                <td style="text-align:center;">${rec.sakit || 0}</td>
                <td style="text-align:center;">${rec.izin || 0}</td>
                <td style="text-align:center;">${rec.alpa || 0}</td>
                <td style="text-align:center; font-weight:bold;">${tot}</td>
            </tr>
        `;
    }).join('');

    const win = window.open('', '_blank');
    if (!win) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    win.document.write(`
        <html>
        <head>
            <title>Rekap Absensi Bulan ${selectedAbsenBulan} - Kelas ${kelasTarget}</title>
            <style>
                @page { size: 215mm 330mm; margin: 15mm; }
                body { font-family: 'Times New Roman', serif; font-size: 11pt; color: #000; }
                h3 { text-align: center; text-transform: uppercase; margin-bottom: 4px; }
                p.sub { text-align: center; margin-top: 0; margin-bottom: 15px; font-size: 10pt; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #000; padding: 5px 8px; font-size: 10pt; }
                th { background: #f2f2f2; }
                .ttd { width: 100%; margin-top: 30px; text-align: center; }
                .ttd td { border: none; }
            </style>
        </head>
        <body onload="window.print()">
            <h3>REKAPITULASI DAFTAR HADIR PESERTA DIDIK</h3>
            <p class="sub">${db.sekolah.namaSekolah} • Kelas ${kelasTarget} • Bulan ${selectedAbsenBulan} • Tahun Ajaran ${db.sekolah.tahunAjaran}</p>
            <table>
                <thead>
                    <tr>
                        <th width="6%">No</th>
                        <th>Nama Peserta Didik</th>
                        <th width="14%">NIS</th>
                        <th width="10%">Sakit</th>
                        <th width="10%">Izin</th>
                        <th width="10%">Alpa</th>
                        <th width="12%">Jumlah</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
            <table class="ttd">
                <tr>
                    <td width="50%">Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong><u>${db.sekolah.kepsekNama}</u></strong><br>NIP. ${db.sekolah.kepsekNip}</td>
                    <td width="50%">${db.sekolah.tempatTanggalCetak}<br>Wali Kelas ${kelasTarget}<br><br><br><br><strong><u>${wali.nama}</u></strong><br>NIP. ${wali.nip}</td>
                </tr>
            </table>
        </body>
        </html>
    `);
    win.document.close();
}

function backupJSON() {
    if (currentUserRole === 'wali') {
        alert("Pencadangan data penuh dialokasikan khusus untuk Akun Admin Sekolah.");
        return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(db));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `BACKUP_RAPOR_SMP_${currentNpsn}_${new Date().toISOString().slice(0,10)}.json`);
    dlAnchorElem.click();
}

function restoreJSON(e) {
    if (currentUserRole === 'wali') {
        alert("Pemulihan data dialokasikan khusus untuk Akun Admin Sekolah.");
        return;
    }
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const data = JSON.parse(evt.target.result);
            if (data.sekolah && data.siswa) {
                db = normalizeSchoolData(data, currentNpsn);
                saveDB(() => {
                    alert("Data Rapor SMP berhasil dipulihkan secara penuh!");
                    location.reload();
                });
            } else {
                alert("Format file backup JSON tidak valid!");
            }
        } catch (err) {
            alert("Gagal membaca file JSON!");
        }
    };
    reader.readAsText(file);
}

function prosesKenaikanKelasMasal() {
    if (currentUserRole === 'wali') {
        alert("Proses Kenaikan Kelas Masal hanya dapat dilakukan oleh Admin Sekolah.");
        return;
    }
    if (!db || !db.siswa || db.siswa.length === 0) {
        alert("Tidak ada data siswa untuk diproses!");
        return;
    }

    const konfirmasi = confirm(
        "Apakah Anda yakin ingin memproses Kenaikan Kelas Masal untuk Tahun Ajaran Baru?\n\n" +
        "1. Sistem akan otomatis mengunduh file Backup JSON sebagai arsip.\n" +
        "2. Siswa Kelas VII - VIII akan dinaikkan 1 tingkat.\n" +
        "3. Siswa Kelas IX akan dinyatakan LULUS & dikeluarkan dari daftar aktif.\n" +
        "4. Data nilai lama akan di-reset untuk tahun ajaran baru."
    );

    if (!konfirmasi) return;

    backupJSON();

    const mapKenaikan = {
        'VII': 'VIII',
        'VIII': 'IX'
    };

    let jumlahNaik = 0;
    let jumlahLulus = 0;
    const siswaAktifBaru = [];

    db.siswa.forEach(siswa => {
        if (siswa.kelas === 'IX') {
            jumlahLulus++;
        } else if (mapKenaikan[siswa.kelas]) {
            siswa.kelas = mapKenaikan[siswa.kelas];
            siswaAktifBaru.push(siswa);
            jumlahNaik++;
        } else {
            siswaAktifBaru.push(siswa);
        }
    });

    db.siswa = siswaAktifBaru;
    db.nilai = [];

    if (db.sekolah && db.sekolah.tahunAjaran) {
        const parts = db.sekolah.tahunAjaran.split('/');
        if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
            const thnAwal = parseInt(parts[0]) + 1;
            const thnAkhir = parseInt(parts[1]) + 1;
            db.sekolah.tahunAjaran = `${thnAwal}/${thnAkhir}`;
        }
    }
    
    if (db.sekolah) {
        db.sekolah.semester = '1 (Ganjil)';
    }

    saveDB(() => {
        alert(
            `Proses Kenaikan Kelas Berhasil Diproses!\n\n` +
            `• Siswa Naik Kelas: ${jumlahNaik} Siswa\n` +
            `• Siswa Lulus (Kelas IX): ${jumlahLulus} Siswa\n` +
            `• Tahun Ajaran Diperbarui: ${db.sekolah.tahunAjaran} - ${db.sekolah.semester}\n\n` +
            `File cadangan JSON riwayat lama telah berhasil diunduh.`
        );
        renderView();
    });
}

// === PANEL KONTROL SUPER ADMIN (PEMILIK APLIKASI + MODE MAINTENANCE) ===
function renderSuperAdminPanel() {
    document.getElementById('login-modal')?.classList.add('hidden');
    document.getElementById('main-app')?.classList.remove('hidden');

    const userDisplay = document.getElementById('user-display');
    if (userDisplay) {
        userDisplay.innerHTML = `PEMILIK APLIKASI <span class="px-1.5 py-0.5 text-[9px] bg-amber-500/20 text-amber-300 rounded font-bold">Super Admin</span>`;
    }

    const container = document.getElementById('content-container');
    if (!container) return;

    const isMaint = multiDb?.maintenance?.active === true;
    const maintMsg = multiDb?.maintenance?.message || 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.';

    const schools = multiDb.schools || {};
    const npsnKeys = Object.keys(schools);

    const rows = npsnKeys.length === 0
        ? `<tr><td colspan="6" class="p-4 text-center text-slate-500">Belum ada sekolah terdaftar.</td></tr>`
        : npsnKeys.map((npsn, idx) => {
            const sc = schools[npsn];
            const isPending = sc.status === 'pending';
            const statusBadge = isPending
                ? `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">Menunggu Konfirmasi</span>`
                : `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Aktif</span>`;

            return `
                <tr class="border-b border-slate-800 hover:bg-slate-900/40">
                    <td class="p-3">${idx + 1}</td>
                    <td class="p-3 font-mono font-bold text-blue-400">${npsn}</td>
                    <td class="p-3 font-semibold text-white">
                        <div>${sc.sekolah?.namaSekolah || '-'}</div>
                        <div class="text-[10px] text-slate-400">Daftar: ${sc.tglDaftar || '-'}</div>
                    </td>
                    <td class="p-3 text-slate-300">${sc.waOperator || '-'}</td>
                    <td class="p-3 text-center">${statusBadge}</td>
                    <td class="p-3 text-center space-x-1.5">
                        <button type="button" onclick="impersonateSchool('${npsn}')" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg" title="Masuk ke Rapor sekolah ini untuk pengujian">
                            🔍 Masuk Rapor
                        </button>
                        ${isPending
                            ? `<button type="button" onclick="setSchoolStatus('${npsn}', 'active')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg">Setujui / Aktifkan</button>`
                            : `<button type="button" onclick="setSchoolStatus('${npsn}', 'pending')" class="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg">Nonaktifkan</button>`
                        }
                        <button type="button" onclick="deleteSchool('${npsn}')" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg">Hapus</button>
                    </td>
                </tr>
            `;
        }).join('');

    container.innerHTML = `
        <div class="space-y-6">
            <div class="glass-card p-6 rounded-2xl border ${isMaint ? 'border-amber-500/50 bg-amber-500/5' : 'border-slate-800'} space-y-4">
                <div class="flex flex-wrap justify-between items-center gap-3 border-b border-slate-800 pb-4">
                    <div>
                        <div class="flex items-center gap-2.5">
                            <h2 class="text-base font-bold text-white uppercase">Kontrol Pemeliharaan Aplikasi (Mode Maintenance)</h2>
                            ${isMaint
                                ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-500 text-slate-950 animate-pulse">SEDANG AKTIF</span>`
                                : `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">NORMAL (ONLINE)</span>`
                            }
                        </div>
                        <p class="text-xs text-slate-400 mt-1">Aktifkan sebelum mengunggah pembaruan kode agar Admin Sekolah & Wali Kelas tidak bisa login sementara.</p>
                    </div>
                    <button type="button" onclick="toggleMaintenanceMode()" class="px-4 py-2.5 rounded-xl text-xs font-extrabold shadow-lg transition-all ${isMaint ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-amber-500 hover:bg-amber-400 text-slate-950'}">
                        ${isMaint ? '✅ Nonaktifkan Maintenance (Buka Login)' : '⚠️ Aktifkan Mode Maintenance'}
                    </button>
                </div>

                <div class="space-y-2">
                    <label class="block text-xs font-semibold text-slate-300">Pesan Pemberitahuan di Halaman Login:</label>
                    <div class="flex flex-col sm:flex-row gap-2">
                        <input type="text" id="maint-message-input" value="${maintMsg.replace(/"/g, '&quot;')}" class="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500" placeholder="Tulis pesan pemberitahuan maintenance...">
                        <button type="button" onclick="saveMaintenanceMessage()" class="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl">
                            Simpan Pesan
                        </button>
                    </div>
                </div>
            </div>

            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
                <div class="flex flex-wrap justify-between items-center gap-3 border-b border-slate-800 pb-4">
                    <div>
                        <h2 class="text-lg font-bold text-white">PANEL KONTROL PEMILIK APLIKASI SMP (MULTI-SEKOLAH)</h2>
                        <p class="text-xs text-slate-400">Kelola persetujuan, aktivasi, dan daftar SMP yang mendaftar di aplikasi</p>
                    </div>
                    <span class="px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-xl text-xs font-bold">
                        Total Sekolah: ${npsnKeys.length}
                    </span>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs text-slate-300">
                        <thead class="bg-slate-900 text-slate-400 uppercase">
                            <tr>
                                <th class="p-3">No</th>
                                <th class="p-3">NPSN</th>
                                <th class="p-3">Nama Sekolah</th>
                                <th class="p-3">WA Operator</th>
                                <th class="p-3 text-center">Status</th>
                                <th class="p-3 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function toggleMaintenanceMode() {
    if (!multiDb.maintenance) {
        multiDb.maintenance = { active: false, message: '' };
    }
    const nextState = !multiDb.maintenance.active;
    const msgInput = document.getElementById('maint-message-input')?.value.trim();
    if (msgInput) {
        multiDb.maintenance.message = msgInput;
    }

    const confirmText = nextState
        ? "Aktifkan Mode Maintenance sekarang?\n\nSeluruh Admin Sekolah & Wali Kelas tidak akan dapat login (dan yang sedang aktif akan otomatis keluar) hingga Anda menonaktifkannya kembali."
        : "Nonaktifkan Mode Maintenance sekarang?\n\nSeluruh Admin Sekolah & Wali Kelas akan dapat kembali login secara normal.";

    if (!confirm(confirmText)) return;

    multiDb.maintenance.active = nextState;
    saveDB(() => {
        renderSuperAdminPanel();
        alert(
            nextState
                ? "⚠️ Mode Maintenance DIAKTIFKAN! Akses login sekolah & wali kelas kini dikunci sementara."
                : "✅ Mode Maintenance DINONAKTIFKAN! Aplikasi kembali dibuka untuk seluruh pengguna."
        );
    });
}

function saveMaintenanceMessage() {
    const msgInput = document.getElementById('maint-message-input')?.value.trim();
    if (!msgInput) {
        alert("Pesan pemberitahuan tidak boleh kosong!");
        return;
    }
    if (!multiDb.maintenance) {
        multiDb.maintenance = { active: false, message: msgInput };
    } else {
        multiDb.maintenance.message = msgInput;
    }
    saveDB(() => {
        renderSuperAdminPanel();
        alert("Pesan pemberitahuan maintenance berhasil diperbarui!");
    });
}

function setSchoolStatus(npsn, newStatus) {
    if (!multiDb.schools || !multiDb.schools[npsn]) return;
    multiDb.schools[npsn].status = newStatus;
    saveDB(() => {
        renderSuperAdminPanel();
        const label = newStatus === 'active' ? 'AKTIF (Disetujui)' : 'NONAKTIF (Menunggu Konfirmasi)';
        alert(`Status sekolah ${multiDb.schools[npsn].sekolah.namaSekolah} berhasil diubah menjadi: ${label}`);
    });
}

function deleteSchool(npsn) {
    if (!multiDb.schools || !multiDb.schools[npsn]) return;
    if (confirm(`Yakin ingin menghapus permanen data sekolah ${multiDb.schools[npsn].sekolah.namaSekolah} (NPSN: ${npsn})?`)) {
        delete multiDb.schools[npsn];
        saveDB(() => {
            renderSuperAdminPanel();
        });
    }
}

// === FITUR LOGIN UJI COBA RAPOR OLEH SUPER ADMIN ===
function impersonateSchool(npsn) {
    if (!multiDb.schools || !multiDb.schools[npsn]) {
        alert("Data sekolah tidak ditemukan!");
        return;
    }

    const schoolAcc = normalizeSchoolData(multiDb.schools[npsn], npsn);
    
    currentNpsn = npsn;
    currentUserRole = 'admin';
    currentWaliKelas = null;
    selectedKelasFilter = 'SEMUA';
    selectedAdmKelas = 'SEMUA';
    currentSiswaIndex = 0;
    currentSiswaUid = null;
    currentTab = 'dashboard';

    sessionStorage.setItem('RAPOR_SMP_CURRENT_NPSN', currentNpsn);
    sessionStorage.setItem('RAPOR_SMP_USER_ROLE', 'admin');
    sessionStorage.setItem('RAPOR_SMP_LOGGED_IN', 'true');
    sessionStorage.setItem('RAPOR_SMP_SUPERADMIN_IMPERSONATE', 'true');
    sessionStorage.removeItem('RAPOR_SMP_WALI_KELAS');

    db = schoolAcc;
    getSelectedSiswa();
    checkAuth();
    renderView();
}

function returnToSuperAdmin() {
    currentNpsn = null;
    currentUserRole = 'superadmin';
    currentWaliKelas = null;
    db = null;

    sessionStorage.setItem('RAPOR_SMP_USER_ROLE', 'superadmin');
    sessionStorage.setItem('RAPOR_SMP_LOGGED_IN', 'true');
    sessionStorage.removeItem('RAPOR_SMP_CURRENT_NPSN');
    sessionStorage.removeItem('RAPOR_SMP_WALI_KELAS');
    sessionStorage.removeItem('RAPOR_SMP_SUPERADMIN_IMPERSONATE');

    renderSuperAdminPanel();
}

// === FITUR IMPORT & EXPORT FORM EXCEL .XLS RAPI (BIODATA & NILAI KOLEKTIF SMP) ===
function parseCSVLine(line, sep) {
    const res = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
            inQuotes = !inQuotes;
        } else if (ch === sep && !inQuotes) {
            res.push(cur.trim());
            cur = '';
        } else {
            cur += ch;
        }
    }
    res.push(cur.trim());
    return res;
}

// Helper membaca baris tabel baik dari file Excel HTML (.xls) maupun CSV lama
function extractRowsFromUploadedFile(rawText) {
    const cleanText = rawText.replace(/^\uFEFF/, '').trim();
    if (cleanText.toLowerCase().includes('<table')) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(cleanText, 'text/html');
        const tables = doc.querySelectorAll('table');
        const targetTable = tables.length > 1 ? tables[tables.length - 1] : tables[0];
        if (!targetTable) return [];

        const rows = [];
        targetTable.querySelectorAll('tr').forEach(tr => {
            // Lewati baris header (<th>)
            if (tr.querySelector('th')) return;
            const cells = Array.from(tr.querySelectorAll('td')).map(td => (td.textContent || '').trim());
            if (cells.length > 0 && cells.some(c => c !== '')) {
                rows.push(cells);
            }
        });
        return rows;
    }

    // Fallback jika yang diunggah adalah file CSV lama
    const lines = cleanText.split(/\r?\n/).filter(l => l.trim() !== '');
    if (lines.length < 2) return [];
    const sep = lines[0].includes(';') ? ';' : ',';
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
        rows.push(parseCSVLine(lines[i], sep));
    }
    return rows;
}

// 1. UNDUH TEMPLATE BIODATA SISWA (EXCEL .XLS RAPI)
function downloadFormBiodataCSV() {
    if (!db) return;
    const kelasDefault = currentUserRole === 'wali'
        ? currentWaliKelas
        : (selectedKelasFilter !== 'SEMUA' ? selectedKelasFilter : 'VII');
    const namaSekolah = (db.sekolah?.namaSekolah || 'SMP').replace(/</g, '&lt;');

    const excelHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office"
              xmlns:x="urn:schemas-microsoft-com:office:excel"
              xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="UTF-8">
            <!--[if gte mso 9]>
            <xml>
                <x:ExcelWorkbook>
                    <x:ExcelWorksheets>
                        <x:ExcelWorksheet>
                            <x:Name>Template Biodata Siswa</x:Name>
                            <x:WorksheetOptions>
                                <x:DisplayGridlines/>
                                <x:FreezePanes/>
                                <x:FrozenNoSplit/>
                                <x:SplitHorizontal>6</x:SplitHorizontal>
                                <x:TopRowBottomPane>6</x:TopRowBottomPane>
                            </x:WorksheetOptions>
                        </x:ExcelWorksheet>
                    </x:ExcelWorksheets>
                </x:ExcelWorkbook>
            </xml>
            <![endif]-->
            <style>
                body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; }
                .title { font-size: 13pt; font-weight: bold; text-align: center; text-transform: uppercase; }
                .subtitle { font-size: 10pt; color: #334155; text-align: center; }
                table.data { border-collapse: collapse; width: 100%; }
                table.data th {
                    background-color: #1e3a8a;
                    color: #ffffff;
                    font-weight: bold;
                    text-align: center;
                    vertical-align: middle;
                    border: 1px solid #0f172a;
                    padding: 7px 6px;
                    font-size: 10pt;
                }
                table.data td {
                    border: 1px solid #94a3b8;
                    padding: 6px 8px;
                    font-size: 10.5pt;
                    vertical-align: middle;
                }
                .text-fmt { mso-number-format: "\\@"; }
            </style>
        </head>
        <body>
            <table>
                <tr><td colspan="22" class="title">TEMPLATE IMPORT BIODATA PESERTA DIDIK - ${namaSekolah}</td></tr>
                <tr><td colspan="22" class="subtitle">Petunjuk: Isi data mulai baris ke-7. Jika belum memiliki NIS/NISN, isi dengan tanda (-). Jangan mengubah susunan kolom!</td></tr>
                <tr><td colspan="22"></td></tr>
            </table>
            <table class="data">
                <colgroup>
                    <col style="width: 60px;"><col style="width: 100px;"><col style="width: 120px;"><col style="width: 220px;">
                    <col style="width: 175px;"><col style="width: 110px;"><col style="width: 130px;"><col style="width: 130px;">
                    <col style="width: 75px;"><col style="width: 200px;"><col style="width: 125px;"><col style="width: 150px;">
                    <col style="width: 95px;"><col style="width: 130px;"><col style="width: 170px;"><col style="width: 170px;">
                    <col style="width: 200px;"><col style="width: 140px;"><col style="width: 140px;"><col style="width: 160px;">
                    <col style="width: 190px;"><col style="width: 140px;">
                </colgroup>
                <thead>
                    <tr>
                        <th rowspan="2">Kelas<br>(VII/VIII/IX)</th>
                        <th rowspan="2">NIS</th>
                        <th rowspan="2">NISN</th>
                        <th rowspan="2">Nama Lengkap Peserta Didik</th>
                        <th rowspan="2">Tempat, Tanggal Lahir</th>
                        <th rowspan="2">Jenis Kelamin</th>
                        <th rowspan="2">Agama</th>
                        <th rowspan="2">Status Keluarga</th>
                        <th rowspan="2">Anak Ke-</th>
                        <th rowspan="2">Alamat Peserta Didik</th>
                        <th rowspan="2">No. Telepon</th>
                        <th rowspan="2">Sekolah Asal (SD/MI)</th>
                        <th colspan="2">Diterima di Sekolah Ini</th>
                        <th colspan="2">Nama Orang Tua</th>
                        <th rowspan="2">Alamat Orang Tua</th>
                        <th colspan="2">Pekerjaan Orang Tua</th>
                        <th colspan="3">Data Wali Peserta Didik</th>
                    </tr>
                    <tr>
                        <th>Di Kelas</th>
                        <th>Tanggal</th>
                        <th>Ayah</th>
                        <th>Ibu</th>
                        <th>Ayah</th>
                        <th>Ibu</th>
                        <th>Nama Wali</th>
                        <th>Alamat Wali</th>
                        <th>Pekerjaan Wali</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="background-color: #fef9c3;">
                        <td style="text-align:center;">${kelasDefault}</td>
                        <td class="text-fmt" style="text-align:center;">-</td>
                        <td class="text-fmt" style="text-align:center;">-</td>
                        <td>Contoh Nama Siswa</td>
                        <td>Soe, 10 Mei 2012</td>
                        <td style="text-align:center;">Laki-Laki</td>
                        <td style="text-align:center;">Kristen Protestan</td>
                        <td style="text-align:center;">Anak Kandung</td>
                        <td style="text-align:center;">1</td>
                        <td>Jl. Merdeka No. 1</td>
                        <td class="text-fmt" style="text-align:center;">08123456789</td>
                        <td>SD Negeri 1</td>
                        <td style="text-align:center;">VII</td>
                        <td>15 Juli 2026</td>
                        <td>Nama Ayah</td>
                        <td>Nama Ibu</td>
                        <td>Jl. Merdeka No. 1</td>
                        <td>Petani</td>
                        <td>Ibu Rumah Tangga</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        </body>
        </html>
    `;

    const blob = new Blob(['\uFEFF' + excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `TEMPLATE_BIODATA_SMP_KELAS_${kelasDefault}.xls`;
    link.click();
}
function downloadFormBiodata() { downloadFormBiodataCSV(); }
function unduhFormBiodata() { downloadFormBiodataCSV(); }

// 2. UNGGAH / IMPOR BIODATA SISWA (MENDUKUNG EXCEL .XLS & CSV)
function uploadFormBiodataCSV(e) {
    const file = e.target.files[0];
    if (!file || !db) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
        const dataRows = extractRowsFromUploadedFile(evt.target.result);
        if (dataRows.length === 0) {
            alert('File kosong atau tidak memiliki baris data siswa!');
            e.target.value = '';
            return;
        }

        let masuk = 0;
        dataRows.forEach((cols, i) => {
            const nama = (cols[3] || '').trim();
            if (!nama || nama.toLowerCase() === 'contoh nama siswa') return;

            const kelasCsv = currentUserRole === 'wali'
                ? currentWaliKelas
                : String(cols[0] || 'VII').trim().toUpperCase();
            const validKelas = KELAS_LIST.includes(kelasCsv) ? kelasCsv : 'VII';

            const rawNis = String(cols[1] || '').trim();
            const rawNisn = String(cols[2] || '').trim();
            const nis = isBlankId(rawNis) ? '-' : rawNis;
            const nisn = isBlankId(rawNisn) ? '-' : rawNisn;

            const existIdx = !isBlankId(nisn)
                ? db.siswa.findIndex(s => !isBlankId(s.nisn) && String(s.nisn).trim() === nisn)
                : db.siswa.findIndex(s => isBlankId(s.nisn) && s.kelas === validKelas && String(s.nama || '').trim().toLowerCase() === nama.toLowerCase());

            const uidSiswa = existIdx !== -1 && db.siswa[existIdx].uid
                ? db.siswa[existIdx].uid
                : `SIS-${currentNpsn}-${validKelas}-${Date.now()}-${i}-${Math.floor(100 + Math.random() * 899)}`;

            const siswaBaru = {
                uid: uidSiswa,
                noUrut: db.siswa.length + 1,
                kelas: validKelas,
                nis: nis,
                nisn: nisn,
                nama: nama,
                ttl: cols[4] || '-',
                jk: cols[5] || 'Laki-Laki',
                agama: cols[6] || '-',
                statusKeluarga: cols[7] || 'Anak Kandung',
                anakKe: cols[8] || '1',
                alamat: cols[9] || '-',
                telp: cols[10] || '-',
                sekolahAsal: cols[11] || '-',
                diterimaKelas: cols[12] || 'VII',
                diterimaTanggal: cols[13] || '-',
                ayah: cols[14] || '-',
                ibu: cols[15] || '-',
                alamatOrangTua: cols[16] || '-',
                pekerjaanAyah: cols[17] || '-',
                pekerjaanIbu: cols[18] || '-',
                namaWali: cols[19] || '-',
                alamatWali: cols[20] || '-',
                telpWali: '-',
                pekerjaanWali: cols[21] || '-'
            };

            if (existIdx !== -1) {
                db.siswa[existIdx] = { ...db.siswa[existIdx], ...siswaBaru };
            } else {
                db.siswa.push(siswaBaru);
            }
            masuk++;
        });

        saveDB(() => {
            e.target.value = '';
            renderView();
            alert(`Berhasil mengimpor ${masuk} data biodata siswa dari file Excel!`);
        });
    };
    reader.readAsText(file);
}

// 3. UNDUH FORM INPUT NILAI KOLEKTIF (EXCEL .XLS BERTINGKAT & RAPI)
function downloadFormNilaiCSV() {
    if (!db) return;
    const listSiswa = getActiveFilteredSiswa();
    if (listSiswa.length === 0) {
        alert('Belum ada data siswa pada kelas yang dipilih!');
        return;
    }

    const esc = (val) => String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const totalCols = 3 + (ALL_MAPEL_HEADER.length * 5);

    const headerRow1 = ALL_MAPEL_HEADER.map((m, i) => {
        const bg = i % 2 === 0 ? '#1e3a8a' : '#0f766e';
        return `<th colspan="5" style="background-color: ${bg};">${esc(m)}</th>`;
    }).join('');

    const headerRow2 = ALL_MAPEL_HEADER.map((_, i) => {
        const bg = i % 2 === 0 ? '#1d4ed8' : '#115e59';
        return `
            <th style="background-color: ${bg}; width: 46px;">UH1</th>
            <th style="background-color: ${bg}; width: 46px;">UH2</th>
            <th style="background-color: ${bg}; width: 46px;">UH3</th>
            <th style="background-color: ${bg}; width: 48px;">UTS</th>
            <th style="background-color: ${bg}; width: 48px;">UAS</th>
        `;
    }).join('');

    const bodyRows = listSiswa.map((s, idx) => {
        const nObj = (db.nilai || []).find(n => isNilaiMatchSiswa(n, s));
        const idCol = !isBlankId(s.nisn) ? s.nisn : s.uid;
        const bgRow = idx % 2 === 1 ? '#f8fafc' : '#ffffff';

        const mapelCells = ALL_MAPEL_HEADER.map(m => {
            const mp = nObj?.mapel?.[m] || {};
            return `
                <td style="text-align:center;">${esc(mp.uh1)}</td>
                <td style="text-align:center;">${esc(mp.uh2)}</td>
                <td style="text-align:center;">${esc(mp.uh3)}</td>
                <td style="text-align:center;">${esc(mp.uts)}</td>
                <td style="text-align:center;">${esc(mp.uas)}</td>
            `;
        }).join('');

        return `
            <tr style="background-color: ${bgRow};">
                <td class="text-fmt" style="text-align:center; color:#475569; font-size:9pt;">${esc(idCol)}</td>
                <td style="font-weight:bold;">${esc(s.nama)}</td>
                <td style="text-align:center; font-weight:bold;">${esc(s.kelas)}</td>
                ${mapelCells}
            </tr>
        `;
    }).join('');

    const labelKelas = currentUserRole === 'wali' ? currentWaliKelas : selectedKelasFilter;
    const namaSekolah = esc(db.sekolah?.namaSekolah || 'SMP');

    const excelHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office"
              xmlns:x="urn:schemas-microsoft-com:office:excel"
              xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="UTF-8">
            <!--[if gte mso 9]>
            <xml>
                <x:ExcelWorkbook>
                    <x:ExcelWorksheets>
                        <x:ExcelWorksheet>
                            <x:Name>Form Nilai Kelas ${labelKelas}</x:Name>
                            <x:WorksheetOptions>
                                <x:DisplayGridlines/>
                                <x:FreezePanes/>
                                <x:FrozenNoSplit/>
                                <x:SplitHorizontal>6</x:SplitHorizontal>
                                <x:TopRowBottomPane>6</x:TopRowBottomPane>
                                <x:SplitVertical>3</x:SplitVertical>
                                <x:LeftColumnRightPane>3</x:LeftColumnRightPane>
                            </x:WorksheetOptions>
                        </x:ExcelWorksheet>
                    </x:ExcelWorksheets>
                </x:ExcelWorkbook>
            </xml>
            <![endif]-->
            <style>
                body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; }
                .title { font-size: 13pt; font-weight: bold; text-align: left; text-transform: uppercase; }
                .subtitle { font-size: 10pt; color: #334155; text-align: left; }
                table.data { border-collapse: collapse; }
                table.data th {
                    background-color: #0f172a;
                    color: #ffffff;
                    font-weight: bold;
                    text-align: center;
                    vertical-align: middle;
                    border: 1px solid #0f172a;
                    padding: 6px 4px;
                    font-size: 9.5pt;
                }
                table.data td {
                    border: 1px solid #94a3b8;
                    padding: 5px 6px;
                    vertical-align: middle;
                    font-size: 10pt;
                    white-space: nowrap;
                }
                .text-fmt { mso-number-format: "\\@"; }
            </style>
        </head>
        <body>
            <table>
                <tr><td colspan="${totalCols}" class="title">FORM INPUT NILAI KOLEKTIF PESERTA DIDIK - ${namaSekolah} (KELAS ${esc(labelKelas)})</td></tr>
                <tr><td colspan="${totalCols}" class="subtitle">Tahun Ajaran: ${esc(db.sekolah?.tahunAjaran)} | Semester: ${esc(db.sekolah?.semester)} | Petunjuk: Isi angka 0-100 pada kolom UH1, UH2, UH3, UTS, UAS. Jangan ubah kolom ID/NISN &amp; susunan kolom!</td></tr>
                <tr><td colspan="${totalCols}"></td></tr>
            </table>
            <table class="data">
                <thead>
                    <tr>
                        <th rowspan="2" style="width: 145px;">ID Sistem / NISN</th>
                        <th rowspan="2" style="width: 220px;">Nama Peserta Didik</th>
                        <th rowspan="2" style="width: 55px;">Kelas</th>
                        ${headerRow1}
                    </tr>
                    <tr>
                        ${headerRow2}
                    </tr>
                </thead>
                <tbody>
                    ${bodyRows}
                </tbody>
            </table>
        </body>
        </html>
    `;

    const blob = new Blob(['\uFEFF' + excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `FORM_NILAI_SMP_KELAS_${labelKelas}.xls`;
    link.click();
}
function downloadFormNilai() { downloadFormNilaiCSV(); }
function unduhFormNilai() { downloadFormNilaiCSV(); }

// 4. UNGGAH / IMPOR NILAI KOLEKTIF (MENDUKUNG EXCEL .XLS & CSV)
function uploadFormNilaiCSV(e) {
    const file = e.target.files[0];
    if (!file || !db) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
        const dataRows = extractRowsFromUploadedFile(evt.target.result);
        if (dataRows.length === 0) {
            alert('File nilai kosong atau tidak terbaca!');
            e.target.value = '';
            return;
        }

        if (!Array.isArray(db.nilai)) db.nilai = [];
        let terupdate = 0;

        dataRows.forEach(cols => {
            const idCol = String(cols[0] || '').trim();
            const namaCsv = String(cols[1] || '').trim();
            const kelasCsv = String(cols[2] || '').trim().toUpperCase();

            let siswa = null;
            if (!isBlankId(idCol)) {
                siswa = db.siswa.find(s =>
                    String(s.uid).trim() === idCol ||
                    (!isBlankId(s.nisn) && String(s.nisn).trim() === idCol)
                );
            }
            if (!siswa && namaCsv) {
                siswa = db.siswa.find(s =>
                    String(s.nama || '').trim().toLowerCase() === namaCsv.toLowerCase() &&
                    (!kelasCsv || s.kelas === kelasCsv)
                );
            }

            if (!siswa) return;
            if (currentUserRole === 'wali' && siswa.kelas !== currentWaliKelas) return;

            const existingNilai = db.nilai.find(n => isNilaiMatchSiswa(n, siswa));
            db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, siswa));

            const nilaiObj = {
                nisn: getSiswaRelationKey(siswa),
                siswaUid: siswa.uid,
                mapel: {},
                ekstra: existingNilai?.ekstra || [
                    { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
                    { nama: 'PMR / UKS', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan dan kesehatan yang baik' },
                    { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
                ],
                absensi: existingNilai?.absensi || { sakit: '0', izin: '0', alpa: '0' },
                catatan: 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.',
                keputusan: existingNilai?.keputusan || (siswa.kelas === 'IX' ? 'Lulus' : 'Naik Kelas')
            };

            let colIdx = 3;
            ALL_MAPEL_HEADER.forEach(m => {
                const parseNum = (v) => (v !== undefined && v !== '' && !isNaN(v)) ? parseFloat(v) : '';
                const uh1 = parseNum(cols[colIdx++]);
                const uh2 = parseNum(cols[colIdx++]);
                const uh3 = parseNum(cols[colIdx++]);
                const uts = parseNum(cols[colIdx++]);
                const uas = parseNum(cols[colIdx++]);

                const valid = [uh1, uh2, uh3, uts, uas].filter(v => v !== '');
                const avg = valid.length > 0 ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : '';

                nilaiObj.mapel[m] = { kkm: 75, uh1, uh2, uh3, uts, uas, nilai: avg };
            });

            const summary = computeMapelSummaryFromObj(nilaiObj.mapel);
            nilaiObj.totalNilai = summary.total;
            nilaiObj.rataRata = summary.rataRata;
            nilaiObj.predikatKeseluruhan = summary.predikat;
            nilaiObj.catatan = summary.catatan;

            db.nilai.push(nilaiObj);
            terupdate++;
        });

        saveDB(() => {
            e.target.value = '';
            renderView();
            alert(`Berhasil mengimpor nilai dari Excel untuk ${terupdate} siswa!`);
        });
    };
    reader.readAsText(file);
}

// === INISIALISASI DROPDOWN BACKUP IDENTITAS (KUNCI KELAS JIKA WALI) ===
function initBackupView() {
    const selectEl = document.getElementById('backup-identitas-kelas');
    if (!selectEl) return;
    if (currentUserRole === 'wali' && currentWaliKelas) {
        selectEl.value = currentWaliKelas;
        selectEl.disabled = true;
    }
}

// === BACKUP IDENTITAS PESERTA DIDIK SMP TERSENDIRI (FORMAT EXCEL .XLS RAPI) ===
function backupIdentitasSiswaExcel(sourceMode) {
    if (!db || !db.sekolah) {
        alert("Data sekolah belum dimuat!");
        return;
    }

    let kelasFilter = 'SEMUA';
    if (currentUserRole === 'wali' && currentWaliKelas) {
        kelasFilter = currentWaliKelas;
    } else if (sourceMode === 'FILTER_AKTIF') {
        kelasFilter = selectedKelasFilter || 'SEMUA';
    } else {
        const selectEl = document.getElementById('backup-identitas-kelas');
        kelasFilter = selectEl ? selectEl.value : 'SEMUA';
    }

    let daftarSiswa = Array.isArray(db.siswa) ? [...db.siswa] : [];
    if (kelasFilter !== 'SEMUA') {
        daftarSiswa = daftarSiswa.filter(s => String(s.kelas).trim().toUpperCase() === kelasFilter);
    }

    if (daftarSiswa.length === 0) {
        alert(`Tidak ada data identitas siswa untuk ${kelasFilter === 'SEMUA' ? 'Semua Kelas' : 'Kelas ' + kelasFilter}!`);
        return;
    }

    // Urutkan rapi berdasarkan Kelas (VII - IX) lalu Nama Lengkap (A - Z)
    const urutanKelas = { 'VII': 1, 'VIII': 2, 'IX': 3 };
    daftarSiswa.sort((a, b) => {
        const kA = urutanKelas[a.kelas] || 99;
        const kB = urutanKelas[b.kelas] || 99;
        if (kA !== kB) return kA - kB;
        return (a.nama || '').localeCompare(b.nama || '');
    });

    const esc = (val) => String(val ?? '-')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const rowsHtml = daftarSiswa.map((s, idx) => {
        const bgRow = idx % 2 === 1 ? 'background-color: #f8fafc;' : 'background-color: #ffffff;';
        return `
            <tr style="${bgRow}">
                <td style="text-align: center;">${idx + 1}</td>
                <td style="text-align: center; font-weight: bold;">${esc(s.kelas)}</td>
                <td class="text-fmt" style="text-align: center;">${esc(formatDisplayId(s.nis))}</td>
                <td class="text-fmt" style="text-align: center;">${esc(formatDisplayId(s.nisn))}</td>
                <td style="font-weight: bold;">${esc(s.nama)}</td>
                <td>${esc(s.ttl)}</td>
                <td style="text-align: center;">${esc(s.jk)}</td>
                <td style="text-align: center;">${esc(s.agama)}</td>
                <td style="text-align: center;">${esc(s.statusKeluarga)}</td>
                <td style="text-align: center;">${esc(s.anakKe)}</td>
                <td>${esc(s.alamat)}</td>
                <td class="text-fmt" style="text-align: center;">${esc(s.telp)}</td>
                <td>${esc(s.sekolahAsal)}</td>
                <td style="text-align: center;">${esc(s.diterimaKelas)}</td>
                <td>${esc(s.diterimaTanggal)}</td>
                <td>${esc(s.ayah)}</td>
                <td>${esc(s.ibu)}</td>
                <td>${esc(s.alamatOrangTua)}</td>
                <td>${esc(s.pekerjaanAyah)}</td>
                <td>${esc(s.pekerjaanIbu)}</td>
                <td>${esc(s.namaWali)}</td>
                <td>${esc(s.alamatWali)}</td>
                <td>${esc(s.pekerjaanWali)}</td>
            </tr>
        `;
    }).join('');

    const labelKelas = kelasFilter === 'SEMUA' ? 'Semua Kelas (VII - IX)' : `Kelas ${kelasFilter}`;
    const tanggalUnduh = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

    const excelHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office"
              xmlns:x="urn:schemas-microsoft-com:office:excel"
              xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="UTF-8">
            <!--[if gte mso 9]>
            <xml>
                <x:ExcelWorkbook>
                    <x:ExcelWorksheets>
                        <x:ExcelWorksheet>
                            <x:Name>Identitas Siswa SMP</x:Name>
                            <x:WorksheetOptions>
                                <x:DisplayGridlines/>
                                <x:FreezePanes/>
                                <x:FrozenNoSplit/>
                                <x:SplitHorizontal>6</x:SplitHorizontal>
                                <x:TopRowBottomPane>6</x:TopRowBottomPane>
                            </x:WorksheetOptions>
                        </x:ExcelWorksheet>
                    </x:ExcelWorksheets>
                </x:ExcelWorkbook>
            </xml>
            <![endif]-->
            <style>
                body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; }
                .title { font-size: 14pt; font-weight: bold; text-align: center; text-transform: uppercase; }
                .subtitle { font-size: 11pt; font-weight: bold; text-align: center; }
                .meta { font-size: 10pt; color: #334155; }
                table.data { border-collapse: collapse; width: 100%; }
                table.data th {
                    background-color: #1e3a8a;
                    color: #ffffff;
                    font-weight: bold;
                    text-align: center;
                    vertical-align: middle;
                    border: 1px solid #0f172a;
                    padding: 8px 6px;
                    font-size: 10.5pt;
                }
                table.data td {
                    border: 1px solid #94a3b8;
                    padding: 6px 8px;
                    vertical-align: middle;
                    font-size: 10.5pt;
                    white-space: nowrap;
                }
                .text-fmt { mso-number-format: "\\@"; }
            </style>
        </head>
        <body>
            <table>
                <tr><td colspan="23" class="title">DATA INDUK &amp; IDENTITAS PESERTA DIDIK SMP</td></tr>
                <tr><td colspan="23" class="subtitle">${esc(db.sekolah.namaSekolah)} (NPSN: ${esc(db.sekolah.npsn || currentNpsn)})</td></tr>
                <tr><td colspan="23" class="meta" style="text-align:center;">Filter: ${esc(labelKelas)} | Tahun Ajaran: ${esc(db.sekolah.tahunAjaran)} | Tanggal Backup: ${esc(tanggalUnduh)} | Total: ${daftarSiswa.length} Siswa</td></tr>
                <tr><td colspan="23"></td></tr>
            </table>

            <table class="data">
                <colgroup>
                    <col style="width: 40px;">
                    <col style="width: 55px;">
                    <col style="width: 95px;">
                    <col style="width: 115px;">
                    <col style="width: 220px;">
                    <col style="width: 175px;">
                    <col style="width: 105px;">
                    <col style="width: 120px;">
                    <col style="width: 130px;">
                    <col style="width: 70px;">
                    <col style="width: 210px;">
                    <col style="width: 120px;">
                    <col style="width: 150px;">
                    <col style="width: 95px;">
                    <col style="width: 130px;">
                    <col style="width: 170px;">
                    <col style="width: 170px;">
                    <col style="width: 210px;">
                    <col style="width: 140px;">
                    <col style="width: 140px;">
                    <col style="width: 160px;">
                    <col style="width: 190px;">
                    <col style="width: 140px;">
                </colgroup>
                <thead>
                    <tr>
                        <th rowspan="2">No</th>
                        <th rowspan="2">Kelas</th>
                        <th rowspan="2">NIS</th>
                        <th rowspan="2">NISN</th>
                        <th rowspan="2">Nama Lengkap Peserta Didik</th>
                        <th rowspan="2">Tempat, Tanggal Lahir</th>
                        <th rowspan="2">Jenis Kelamin</th>
                        <th rowspan="2">Agama</th>
                        <th rowspan="2">Status Keluarga</th>
                        <th rowspan="2">Anak Ke-</th>
                        <th rowspan="2">Alamat Peserta Didik</th>
                        <th rowspan="2">No. Telepon</th>
                        <th rowspan="2">Sekolah Asal (SD/MI)</th>
                        <th colspan="2">Diterima di Sekolah Ini</th>
                        <th colspan="2">Nama Orang Tua</th>
                        <th rowspan="2">Alamat Orang Tua</th>
                        <th colspan="2">Pekerjaan Orang Tua</th>
                        <th colspan="3">Data Wali Peserta Didik</th>
                    </tr>
                    <tr>
                        <th>Di Kelas</th>
                        <th>Tanggal</th>
                        <th>Ayah</th>
                        <th>Ibu</th>
                        <th>Ayah</th>
                        <th>Ibu</th>
                        <th>Nama Wali</th>
                        <th>Alamat Wali</th>
                        <th>Pekerjaan Wali</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        </body>
        </html>
    `;

    const blob = new Blob(['\uFEFF' + excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const namaSekolahClean = (db.sekolah.namaSekolah || 'SMP').replace(/[^a-zA-Z0-9]/g, '_');
    const namaKelasClean = kelasFilter === 'SEMUA' ? 'Semua_Kelas' : `Kelas_${kelasFilter}`;
    const tglFile = new Date().toISOString().slice(0, 10);

    a.href = url;
    a.download = `BACKUP_IDENTITAS_SISWA_${namaSekolahClean}_${namaKelasClean}_${tglFile}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
