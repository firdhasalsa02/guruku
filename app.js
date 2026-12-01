/**
 * SIPENARI - Sistem Informasi Pengolahan Nilai & E-Rapor Berbasis Web
 * Versi: 2.5
 */

// Keys LocalStorage
const STORAGE_KEY = 'SIPENARI_APP_DATA_V2';
const AUTH_KEY = 'SIPENARI_AUTH_SESSION_V2';

// Inisialisasi Data Bawaan / Demo
const DEFAULT_DATA = {
  bobot: {
    tugas: 30,
    uts: 30,
    uas: 40
  },
  siswa: [
    { id: 'S01', nisn: '0061245890', nama: 'Ahmad Fauzan Pratama', jk: 'L', kelas: 'X-A', ttl: 'Jakarta, 12 Januari 2008' },
    { id: 'S02', nisn: '0062391023', nama: 'Annisa Putri Ramadhani', jk: 'P', kelas: 'X-A', ttl: 'Bandung, 23 Maret 2008' },
    { id: 'S03', nisn: '0063198471', nama: 'Bagas Aditya Nugraha', jk: 'L', kelas: 'X-A', ttl: 'Surabaya, 05 Juli 2008' },
    { id: 'S04', nisn: '0064918234', nama: 'Cantika Dewi Maharani', jk: 'P', kelas: 'X-A', ttl: 'Yogyakarta, 19 Oktober 2008' },
    { id: 'S05', nisn: '0065812903', nama: 'Dimas Arya Saputra', jk: 'L', kelas: 'X-A', ttl: 'Semarang, 02 Februari 2008' },
    { id: 'S06', nisn: '0066129845', nama: 'Fadhilah Nur Aisyah', jk: 'P', kelas: 'X-A', ttl: 'Malang, 14 Agustus 2008' },
    { id: 'S07', nisn: '0067341029', nama: 'Gilang Ramadhan', jk: 'L', kelas: 'X-A', ttl: 'Jakarta, 29 September 2008' },
    { id: 'S08', nisn: '0068192837', nama: 'Hana Khairunnisa', jk: 'P', kelas: 'X-A', ttl: 'Bogor, 11 Desember 2008' },
    { id: 'S09', nisn: '0069018273', nama: 'Irfan Maulana Syahputra', jk: 'L', kelas: 'X-A', ttl: 'Depok, 08 April 2008' },
    { id: 'S10', nisn: '0060912834', nama: 'Jessica Olivia Tan', jk: 'P', kelas: 'X-A', ttl: 'Jakarta, 17 Mei 2008' },
    { id: 'S11', nisn: '0061928301', nama: 'Kurnia Wahyu Hidayat', jk: 'L', kelas: 'X-A', ttl: 'Solo, 03 Juni 2008' },
    { id: 'S12', nisn: '0062839102', nama: 'Larasati Ayu Wulandari', jk: 'P', kelas: 'X-A', ttl: 'Bekasi, 25 November 2008' }
  ],
  mapel: [
    { id: 'M01', kode: 'PAI', nama: 'Pendidikan Agama & Budi Pekerti', kategori: 'Umum', kkm: 75, guru: 'Ustadz Drs. H. Mansyur, M.Ag.' },
    { id: 'M02', kode: 'PPKN', nama: 'Pendidikan Pancasila & Kewarganegaraan', kategori: 'Umum', kkm: 75, guru: 'Budi Hartono, S.Pd.' },
    { id: 'M03', kode: 'BIN', nama: 'Bahasa Indonesia', kategori: 'Umum', kkm: 75, guru: 'Dra. Endang Sulastri' },
    { id: 'M04', kode: 'MTK', nama: 'Matematika Wajib', kategori: 'Umum', kkm: 72, guru: 'Rahmat Hidayat, S.Pd., M.Si.' },
    { id: 'M05', kode: 'SEJ', nama: 'Sejarah Indonesia', kategori: 'Umum', kkm: 75, guru: 'Siti Rahmawati, M.Pd.' },
    { id: 'M06', kode: 'BIG', nama: 'Bahasa Inggris', kategori: 'Umum', kkm: 75, guru: 'Sarah Wijaya, M.Hum.' },
    { id: 'M07', kode: 'FIS', nama: 'Fisika Dasar', kategori: 'Peminatan', kkm: 70, guru: 'Ir. Hendra Gunawan, S.Pd.' },
    { id: 'M08', kode: 'BIO', nama: 'Biologi Umum', kategori: 'Peminatan', kkm: 72, guru: 'Dr. Ratna Kartika, M.Biotech.' },
    { id: 'M09', kode: 'INF', nama: 'Informatika', kategori: 'Umum', kkm: 75, guru: 'Fajar Nugroho, S.Kom., M.Cs.' }
  ],
  // Data Nilai format: "siswaId_mapelId": { tugas, uts, uas, catatan }
  nilai: {}
};

// Seed Nilai Default
function generateInitialGrades() {
  const scoresSeed = [
    [88, 85, 90], [92, 90, 94], [80, 78, 82], [95, 94, 96],
    [76, 75, 78], [91, 92, 93], [74, 70, 75], [89, 88, 91],
    [82, 80, 85], [90, 91, 92], [78, 77, 80], [86, 85, 87]
  ];

  DEFAULT_DATA.siswa.forEach((s, sIndex) => {
    DEFAULT_DATA.mapel.forEach((m, mIndex) => {
      const base = scoresSeed[sIndex];
      const offset = (mIndex % 3) - 1;
      const tugas = Math.min(100, Math.max(65, base[0] + offset * 2));
      const uts = Math.min(100, Math.max(60, base[1] + offset * 3));
      const uas = Math.min(100, Math.max(65, base[2] + offset));
      
      const key = `${s.id}_${m.id}`;
      DEFAULT_DATA.nilai[key] = {
        tugas: tugas,
        uts: uts,
        uas: uas,
        catatan: ''
      };
    });
  });
}
generateInitialGrades();

// State Aplikasi
let appData = {};
let mapelChartInstance = null;

// Default Admin Profile
const DEFAULT_ADMIN_USER = {
  role: 'admin',
  id: 'ADM01',
  username: 'admin',
  name: 'Dra. Hj. Nurhidayah, M.Pd.',
  nip: '19780821 200501 2 004',
  jabatan: 'Wali Kelas / Guru Pengampu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
};

let currentUser = DEFAULT_ADMIN_USER;

// ================= STORAGE FUNCTIONS =================
function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      appData = JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing stored data, using default:', e);
      appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  } else {
    appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveData();
  }

  // Pastikan Mata Pelajaran Informatika terdaftar (Upgrade data lama jika ada di localStorage)
  const hasInformatika = appData.mapel.some(m => m.kode === 'INF' || m.nama.toLowerCase().includes('informatika'));
  if (!hasInformatika) {
    const infMapel = { id: 'M09', kode: 'INF', nama: 'Informatika', kategori: 'Umum', kkm: 75, guru: 'Fajar Nugroho, S.Kom., M.Cs.' };
    appData.mapel.push(infMapel);

    const infScores = [88, 92, 85, 96, 80, 94, 78, 90, 85, 93, 82, 89];
    appData.siswa.forEach((s, idx) => {
      const key = `${s.id}_M09`;
      if (!appData.nilai[key]) {
        const val = infScores[idx % infScores.length];
        appData.nilai[key] = {
          tugas: val,
          uts: Math.max(65, val - 3),
          uas: Math.min(100, val + 2),
          catatan: 'Menunjukkan kemampuan computational thinking, logika algoritma, dan literasi digital yang sangat baik.'
        };
      }
    });
    saveData();
  }

  // Load Auth Session
  const storedAuth = localStorage.getItem(AUTH_KEY);
  if (storedAuth) {
    try {
      currentUser = JSON.parse(storedAuth);
    } catch (e) {
      currentUser = DEFAULT_ADMIN_USER;
    }
  } else {
    currentUser = DEFAULT_ADMIN_USER;
    localStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  updateStats();
}

function resetToDefault() {
  if (confirm('Apakah Anda yakin ingin memuat ulang data demo bawaan? Semua modifikasi terkini akan diatur ulang.')) {
    localStorage.removeItem(STORAGE_KEY);
    loadData();
    initApp();
    showToast('Data demo berhasil dimuat ulang!', 'success');
  }
}

function exportData() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `SIPENARI_Backup_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  showToast('Cadangan data berhasil diunduh.', 'success');
}

// ================= AUTHENTICATION & MULTI-ROLE =================
function openModalLogin() {
  const modal = document.getElementById('modal-login');
  populateSelectLoginSiswa();
  modal.classList.remove('hidden');
}

function closeModalLogin() {
  const modal = document.getElementById('modal-login');
  modal.classList.add('hidden');
}

function switchLoginRole(role) {
  const btnAdmin = document.getElementById('tab-login-btn-admin');
  const btnSiswa = document.getElementById('tab-login-btn-siswa');
  const panelAdmin = document.getElementById('login-panel-admin');
  const panelSiswa = document.getElementById('login-panel-siswa');

  if (role === 'admin') {
    btnAdmin.className = 'py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 bg-white text-indigo-700 shadow-sm';
    btnSiswa.className = 'py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 text-slate-600 hover:text-indigo-600';
    panelAdmin.classList.remove('hidden');
    panelSiswa.classList.add('hidden');
  } else {
    btnSiswa.className = 'py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 bg-white text-emerald-700 shadow-sm';
    btnAdmin.className = 'py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 text-slate-600 hover:text-indigo-600';
    panelSiswa.classList.remove('hidden');
    panelAdmin.classList.add('hidden');
  }
}

function populateSelectLoginSiswa() {
  const sel = document.getElementById('login-siswa-select');
  if (!sel) return;
  sel.innerHTML = '';

  appData.siswa.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.nama} (${s.kelas}) - NISN: ${s.nisn}`;
    sel.appendChild(opt);
  });
}

function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

function loginAsAdmin(username, password) {
  if ((username === 'admin' || username === 'guru') && password === 'admin123') {
    currentUser = { ...DEFAULT_ADMIN_USER };
    localStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
    closeModalLogin();
    applyUserPermissions();
    switchTab('dashboard');
    showToast(`Selamat datang kembali, ${currentUser.name}!`, 'success');
  } else {
    alert('Username atau password Admin salah!\n(Default: admin / admin123)');
  }
}

function loginAsSiswa(siswaId, password) {
  const siswa = appData.siswa.find(s => s.id === siswaId);
  if (!siswa) {
    alert('Data siswa tidak ditemukan.');
    return;
  }

  if (password === 'siswa123' || password === siswa.nisn || password === siswa.nisn.slice(-4)) {
    currentUser = {
      role: 'siswa',
      id: siswa.id,
      nisn: siswa.nisn,
      name: siswa.nama,
      kelas: siswa.kelas,
      jk: siswa.jk,
      ttl: siswa.ttl,
      avatar: siswa.jk === 'L' 
        ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80' 
        : 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80'
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
    closeModalLogin();
    applyUserPermissions();
    switchTab('dashboard');
    showToast(`Selamat datang di portal e-rapor, ${currentUser.name}!`, 'success');
  } else {
    alert('Kata sandi siswa salah!\n(Default: siswa123)');
  }
}

function demoLoginAdmin() {
  loginAsAdmin('admin', 'admin123');
}

function demoLoginSiswa(siswaId) {
  loginAsSiswa(siswaId, 'siswa123');
}

function handleLogout() {
  openModalLogin();
}

function applyUserPermissions() {
  const isAdmin = currentUser.role === 'admin';

  // 1. Update Header UI
  const headerContainer = document.getElementById('header-user-profile');
  const headerAdminTools = document.getElementById('header-admin-tools');

  if (headerAdminTools) {
    if (isAdmin) {
      headerAdminTools.classList.remove('hidden');
    } else {
      headerAdminTools.classList.add('hidden');
    }
  }

  if (headerContainer) {
    headerContainer.innerHTML = `
      <div class="flex items-center space-x-2">
        <img class="w-8 h-8 rounded-full ring-2 ${isAdmin ? 'ring-indigo-500' : 'ring-emerald-500'} object-cover" 
             src="${currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}" alt="${currentUser.name}">
        <div class="hidden lg:block text-left">
          <span class="block text-xs font-semibold text-slate-700 leading-tight">${currentUser.name}</span>
          <span class="inline-block text-[10px] font-bold px-1.5 py-0.2 rounded-full ${isAdmin ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}">
            ${isAdmin ? 'Admin / Guru' : `Siswa (${currentUser.kelas})`}
          </span>
        </div>
        <button onclick="handleLogout()" title="Ganti Akun / Keluar" class="ml-1 p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-lg text-xs transition">
          <i class="fa-solid fa-right-from-bracket"></i>
        </button>
      </div>
    `;
  }

  // 2. Sidebar Role Card & Navigation tabs
  const sidebarRoleCard = document.getElementById('sidebar-role-card');
  if (sidebarRoleCard) {
    sidebarRoleCard.innerHTML = `
      <div class="flex items-center space-x-2.5">
        <div class="w-9 h-9 rounded-xl ${isAdmin ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'} flex items-center justify-center text-sm font-bold flex-shrink-0">
          <i class="fa-solid ${isAdmin ? 'fa-chalkboard-user' : 'fa-user-graduate'}"></i>
        </div>
        <div class="overflow-hidden">
          <span class="block text-[11px] font-bold text-slate-800 truncate">${currentUser.name}</span>
          <span class="block text-[10px] text-slate-400 font-mono">${isAdmin ? 'NIP: ' + (currentUser.nip || '-') : 'NISN: ' + (currentUser.nisn || '-')}</span>
        </div>
      </div>
    `;
  }

  // Toggle Admin-only Sidebar Tabs
  document.querySelectorAll('[data-role="admin"]').forEach(el => {
    if (isAdmin) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });

  // Sidebar labels
  const labelDashboard = document.getElementById('label-nav-dashboard');
  const labelRapor = document.getElementById('label-nav-rapor');
  const sidebarProgress = document.getElementById('sidebar-progress-card');

  if (labelDashboard) {
    labelDashboard.textContent = isAdmin ? 'Dashboard & Analisis' : 'Dashboard Siswa';
  }
  if (labelRapor) {
    labelRapor.textContent = isAdmin ? 'Cetak E-Rapor' : 'E-Rapor Saya';
  }
  if (sidebarProgress) {
    if (isAdmin) sidebarProgress.classList.remove('hidden');
    else sidebarProgress.classList.add('hidden');
  }

  // 3. Dashboard Banners
  const bannerAdmin = document.getElementById('hero-admin-banner');
  const bannerSiswa = document.getElementById('hero-siswa-banner');
  const workflowGuide = document.getElementById('dashboard-workflow-guide');
  const siswaBannerNama = document.getElementById('siswa-banner-nama');

  if (isAdmin) {
    if (bannerAdmin) bannerAdmin.classList.remove('hidden');
    if (bannerSiswa) bannerSiswa.classList.add('hidden');
    if (workflowGuide) workflowGuide.classList.remove('hidden');
  } else {
    if (bannerAdmin) bannerAdmin.classList.add('hidden');
    if (bannerSiswa) bannerSiswa.classList.remove('hidden');
    if (workflowGuide) workflowGuide.classList.add('hidden');
    if (siswaBannerNama) siswaBannerNama.textContent = `Halo, ${currentUser.name}!`;
  }

  // 4. Rapor Tab UI
  const raporSelector = document.getElementById('rapor-selector-container');
  const raporBadge = document.getElementById('rapor-student-info-badge');
  const raporBadgeName = document.getElementById('rapor-student-badge-name');

  if (isAdmin) {
    if (raporSelector) raporSelector.classList.remove('hidden');
    if (raporBadge) raporBadge.classList.add('hidden');
  } else {
    if (raporSelector) raporSelector.classList.add('hidden');
    if (raporBadge) raporBadge.classList.remove('hidden');
    if (raporBadgeName) raporBadgeName.textContent = `${currentUser.name} (${currentUser.nisn})`;

    const selRapor = document.getElementById('select-siswa-rapor');
    if (selRapor) {
      selRapor.value = currentUser.id;
    }
  }

  // Refresh Stats and Charts based on current user role
  updateStats();
  renderChartNilaiMapel();
  renderTopRanking();
}

// ================= KALKULASI NILAI =================
function hitungNilaiAkhir(tugas, uts, uas) {
  const bTugas = (appData.bobot.tugas || 30) / 100;
  const bUts = (appData.bobot.uts || 30) / 100;
  const bUas = (appData.bobot.uas || 40) / 100;

  const na = (tugas * bTugas) + (uts * bUts) + (uas * bUas);
  return Math.round(na * 10) / 10;
}

function getPredikat(nilaiAkhir) {
  if (nilaiAkhir >= 90) return { kode: 'A', ket: 'Sangat Baik' };
  if (nilaiAkhir >= 80) return { kode: 'B', ket: 'Baik' };
  if (nilaiAkhir >= 75) return { kode: 'C', ket: 'Cukup' };
  return { kode: 'D', ket: 'Perlu Bimbingan' };
}

function generateDeskripsiCapaian(predikat, namaMapel) {
  switch (predikat) {
    case 'A':
      return `Menunjukkan penguasaan materi yang sangat istimewa dan mampu menuntaskan seluruh capaian pembelajaran ${namaMapel} secara optimal.`;
    case 'B':
      return `Menunjukkan pemahaman yang baik dan telah mencapai tujuan pembelajaran pada materi utama ${namaMapel}.`;
    case 'C':
      return `Cukup menguasai kompetensi dasar, disarankan untuk memperbanyak latihan pemecahan soal ${namaMapel}.`;
    default:
      return `Perlu bimbingan dan pendampingan khusus serta remedial pada kompetensi inti mata pelajaran ${namaMapel}.`;
  }
}

// ================= TOAST NOTIFICATION =================
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const toastIcon = document.getElementById('toast-icon');

  toastMsg.textContent = msg;
  if (type === 'success') {
    toastIcon.className = 'fa-solid fa-circle-check text-emerald-400 text-sm';
  } else if (type === 'warning') {
    toastIcon.className = 'fa-solid fa-triangle-exclamation text-amber-400 text-sm';
  } else {
    toastIcon.className = 'fa-solid fa-circle-xmark text-rose-400 text-sm';
  }

  toast.classList.remove('translate-y-20', 'opacity-0');
  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 3200);
}

// ================= NAVIGATION / TABS =================
function switchTab(targetTabId) {
  // Guard admin-only tabs
  if (currentUser.role === 'siswa' && ['siswa', 'mapel', 'nilai'].includes(targetTabId)) {
    showToast('Akses dibatasi. Modul ini khusus untuk Administrator dan Guru.', 'warning');
    targetTabId = 'dashboard';
  }

  document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active-tab', 'text-indigo-700', 'bg-indigo-50/80'));

  const targetPane = document.getElementById(`tab-${targetTabId}`);
  const targetNavBtn = document.querySelector(`.nav-tab[data-tab="${targetTabId}"]`);

  if (targetPane) {
    targetPane.classList.remove('hidden');
  }
  if (targetNavBtn) {
    targetNavBtn.classList.add('active-tab', 'text-indigo-700', 'bg-indigo-50/80');
  }

  // Refresh view specific components
  if (targetTabId === 'dashboard') {
    renderChartNilaiMapel();
    renderTopRanking();
  } else if (targetTabId === 'siswa') {
    renderTabelSiswa();
  } else if (targetTabId === 'mapel') {
    renderTabelMapel();
    populateFormBobot();
  } else if (targetTabId === 'nilai') {
    renderInputNilai();
  } else if (targetTabId === 'rapor') {
    populateSelectSiswaRapor();
    if (currentUser.role === 'siswa') {
      const selRapor = document.getElementById('select-siswa-rapor');
      if (selRapor) selRapor.value = currentUser.id;
    }
    renderRaporSiswa();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================= TAB 1: DASHBOARD =================
function updateStats() {
  const isAdmin = currentUser.role === 'admin';

  if (isAdmin) {
    // Mode Admin: Seluruh Siswa & Kelas
    const totalSiswa = appData.siswa.length;
    const totalMapel = appData.mapel.length;

    document.getElementById('stat-title-1').textContent = 'Total Siswa Terdaftar';
    document.getElementById('stat-total-siswa').textContent = totalSiswa;
    document.getElementById('stat-sub-1').innerHTML = '<i class="fa-solid fa-circle-check mr-1"></i> Data Aktif Kelas X-A';

    document.getElementById('stat-title-2').textContent = 'Mata Pelajaran';
    document.getElementById('stat-total-mapel').textContent = totalMapel;
    document.getElementById('stat-sub-2').textContent = 'Umum & Peminatan';

    let sumAllNA = 0;
    let countAll = 0;
    let tuntasCount = 0;

    appData.siswa.forEach(s => {
      appData.mapel.forEach(m => {
        const score = appData.nilai[`${s.id}_${m.id}`];
        if (score && score.uas !== undefined) {
          const na = hitungNilaiAkhir(score.tugas, score.uts, score.uas);
          sumAllNA += na;
          countAll++;
          if (na >= m.kkm) {
            tuntasCount++;
          }
        }
      });
    });

    const avgAll = countAll > 0 ? (sumAllNA / countAll).toFixed(1) : 0;
    const persenTuntas = countAll > 0 ? ((tuntasCount / countAll) * 100).toFixed(1) : 0;

    document.getElementById('stat-title-3').textContent = 'Rata-Rata Kelas';
    document.getElementById('stat-rata-kelas').textContent = avgAll;
    document.getElementById('stat-sub-3').innerHTML = '<i class="fa-solid fa-arrow-trend-up mr-1"></i> Predikat Baik (B)';

    document.getElementById('stat-title-4').textContent = 'Ketuntasan Klasikal';
    document.getElementById('stat-ketuntasan').textContent = `${persenTuntas}%`;
    document.getElementById('stat-sub-4').textContent = 'KKM Rata-rata: 75';

    // Progress bar in sidebar
    const progressPercent = Math.min(100, Math.round((countAll / (totalSiswa * totalMapel || 1)) * 100));
    const elBar = document.getElementById('progress-bar-fill');
    const elTxt = document.getElementById('progress-percent');
    if (elBar && elTxt) {
      elBar.style.width = `${progressPercent}%`;
      elTxt.textContent = `${progressPercent}%`;
    }
  } else {
    // Mode Siswa: Personal Dashboard
    let studentSum = 0;
    let mapelCount = 0;
    let mapelTuntas = 0;

    appData.mapel.forEach(m => {
      const score = appData.nilai[`${currentUser.id}_${m.id}`];
      if (score) {
        const na = hitungNilaiAkhir(score.tugas, score.uts, score.uas);
        studentSum += na;
        mapelCount++;
        if (na >= m.kkm) mapelTuntas++;
      }
    });

    const studentAvg = mapelCount > 0 ? (studentSum / mapelCount).toFixed(1) : 0;

    // Hitung Ranking Siswa
    const rankings = appData.siswa.map(s => {
      let sum = 0;
      let count = 0;
      appData.mapel.forEach(m => {
        const sc = appData.nilai[`${s.id}_${m.id}`];
        if (sc) {
          sum += hitungNilaiAkhir(sc.tugas, sc.uts, sc.uas);
          count++;
        }
      });
      return { id: s.id, avg: count > 0 ? sum / count : 0 };
    }).sort((a, b) => b.avg - a.avg);

    const rankIndex = rankings.findIndex(r => r.id === currentUser.id);
    const myRank = rankIndex !== -1 ? rankIndex + 1 : '-';

    document.getElementById('stat-title-1').textContent = 'Rata-Rata Nilai Saya';
    document.getElementById('stat-total-siswa').textContent = studentAvg;
    document.getElementById('stat-sub-1').innerHTML = '<i class="fa-solid fa-star mr-1 text-amber-500"></i> Semester Ganjil';

    document.getElementById('stat-title-2').textContent = 'Peringkat di Kelas';
    document.getElementById('stat-total-mapel').textContent = `Ke-${myRank}`;
    document.getElementById('stat-sub-2').textContent = `Dari ${appData.siswa.length} Siswa`;

    document.getElementById('stat-title-3').textContent = 'Mapel Mencapai KKM';
    document.getElementById('stat-rata-kelas').textContent = `${mapelTuntas} / ${mapelCount}`;
    document.getElementById('stat-sub-3').innerHTML = '<i class="fa-solid fa-circle-check mr-1 text-emerald-500"></i> Tuntas Belajar';

    const predObj = getPredikat(parseFloat(studentAvg));
    document.getElementById('stat-title-4').textContent = 'Predikat Capaian';
    document.getElementById('stat-ketuntasan').textContent = predObj.kode;
    document.getElementById('stat-sub-4').textContent = predObj.ket;
  }
}

function renderChartNilaiMapel() {
  const ctx = document.getElementById('chartNilaiMapel');
  if (!ctx) return;

  const isAdmin = currentUser.role === 'admin';
  const mainTitle = document.getElementById('chart-main-title');
  const subTitle = document.getElementById('chart-sub-title');

  if (mainTitle && subTitle) {
    if (isAdmin) {
      mainTitle.textContent = 'Perbandingan Rata-rata Nilai per Mapel';
      subTitle.textContent = 'Rerata capaian nilai siswa per mata pelajaran terhadap batas KKM';
    } else {
      mainTitle.textContent = `Grafik Capaian Nilai Ananda (${currentUser.name})`;
      subTitle.textContent = 'Perbandingan nilai akhir ananda per mata pelajaran terhadap batas KKM';
    }
  }

  const labels = [];
  const nilaiDataset = [];
  const kkmData = [];

  appData.mapel.forEach(m => {
    labels.push(m.kode);
    kkmData.push(m.kkm);

    if (isAdmin) {
      let sum = 0;
      let count = 0;
      appData.siswa.forEach(s => {
        const score = appData.nilai[`${s.id}_${m.id}`];
        if (score) {
          sum += hitungNilaiAkhir(score.tugas, score.uts, score.uas);
          count++;
        }
      });
      nilaiDataset.push(count > 0 ? Number((sum / count).toFixed(1)) : 0);
    } else {
      const score = appData.nilai[`${currentUser.id}_${m.id}`];
      if (score) {
        nilaiDataset.push(hitungNilaiAkhir(score.tugas, score.uts, score.uas));
      } else {
        nilaiDataset.push(0);
      }
    }
  });

  if (mapelChartInstance) {
    mapelChartInstance.destroy();
  }

  const datasetLabel = isAdmin ? 'Rata-Rata Kelas' : `Nilai Ananda (${currentUser.name})`;
  const barColor = isAdmin ? 'rgba(99, 102, 241, 0.85)' : 'rgba(16, 185, 129, 0.85)';
  const borderColor = isAdmin ? 'rgb(79, 70, 229)' : 'rgb(5, 150, 105)';

  mapelChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: datasetLabel,
          data: nilaiDataset,
          backgroundColor: barColor,
          borderColor: borderColor,
          borderWidth: 1.5,
          borderRadius: 6
        },
        {
          type: 'line',
          label: 'Standar KKM',
          data: kkmData,
          borderColor: 'rgb(239, 68, 68)',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderWidth: 2,
          borderDash: [5, 5],
          pointStyle: 'circle',
          pointRadius: 4,
          pointBackgroundColor: 'rgb(239, 68, 68)'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { font: { size: 11 } }
        },
        tooltip: {
          backgroundColor: '#1e293b',
          titleFont: { size: 12 },
          bodyFont: { size: 11 },
          padding: 10
        }
      },
      scales: {
        y: {
          min: 50,
          max: 100,
          ticks: { stepSize: 10, font: { size: 11 } },
          grid: { color: '#f1f5f9' }
        },
        x: {
          ticks: { font: { size: 11, weight: '600' } },
          grid: { display: false }
        }
      }
    }
  });
}

function renderTopRanking() {
  const container = document.getElementById('top-students-list');
  if (!container) return;

  const studentStats = appData.siswa.map(s => {
    let sum = 0;
    let count = 0;
    appData.mapel.forEach(m => {
      const score = appData.nilai[`${s.id}_${m.id}`];
      if (score) {
        sum += hitungNilaiAkhir(score.tugas, score.uts, score.uas);
        count++;
      }
    });
    const avg = count > 0 ? (sum / count) : 0;
    return { ...s, avg: avg };
  });

  studentStats.sort((a, b) => b.avg - a.avg);
  const top5 = studentStats.slice(0, 5);

  container.innerHTML = '';
  const badges = [
    'bg-amber-100 text-amber-700 border-amber-300',
    'bg-slate-200 text-slate-700 border-slate-300',
    'bg-orange-100 text-orange-700 border-orange-300'
  ];

  top5.forEach((st, idx) => {
    const badgeClass = idx < 3 ? badges[idx] : 'bg-slate-50 text-slate-500 border-slate-200';
    const isCurrentUser = currentUser.role === 'siswa' && currentUser.id === st.id;

    const row = document.createElement('div');
    row.className = `flex items-center justify-between p-2.5 rounded-xl border transition ${isCurrentUser ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400/50' : 'border-slate-100 hover:bg-slate-50'}`;
    row.innerHTML = `
      <div class="flex items-center space-x-3">
        <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${badgeClass}">
          ${idx + 1}
        </span>
        <div>
          <h4 class="text-xs font-bold text-slate-800 ${isCurrentUser ? 'text-emerald-900 font-black' : ''}">
            ${st.nama} ${isCurrentUser ? '<span class="text-[9px] bg-emerald-200 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold ml-1">Saya</span>' : ''}
          </h4>
          <p class="text-[10px] text-slate-400">NISN: ${st.nisn}</p>
        </div>
      </div>
      <div class="text-right">
        <span class="text-xs font-extrabold ${isCurrentUser ? 'text-emerald-700' : 'text-indigo-600'}">${st.avg.toFixed(1)}</span>
        <p class="text-[10px] text-slate-400">Rata-rata</p>
      </div>
    `;
    container.appendChild(row);
  });
}

// ================= TAB 2: DATA SISWA =================
function renderTabelSiswa() {
  const tbody = document.getElementById('tbody-siswa');
  const searchInput = document.getElementById('search-siswa');
  const filterKelasSelect = document.getElementById('filter-kelas-siswa');

  const search = searchInput ? searchInput.value.toLowerCase() : '';
  const filterKelas = filterKelasSelect ? filterKelasSelect.value : 'ALL';

  const filtered = appData.siswa.filter(s => {
    const matchSearch = s.nama.toLowerCase().includes(search) || s.nisn.includes(search);
    const matchKelas = filterKelas === 'ALL' || s.kelas === filterKelas;
    return matchSearch && matchKelas;
  });

  tbody.innerHTML = '';

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="py-8 text-center text-slate-400 text-xs">
          <i class="fa-solid fa-user-slash text-2xl mb-2 text-slate-300 block"></i>
          Tidak ada data siswa yang cocok dengan pencarian.
        </td>
      </tr>
    `;
  } else {
    filtered.forEach((s, i) => {
      const tr = document.createElement('tr');
      tr.className = 'hover:bg-slate-50 transition border-b border-slate-100';
      tr.innerHTML = `
        <td class="py-3 px-4 text-center text-slate-400">${i + 1}</td>
        <td class="py-3 px-4 font-mono font-semibold text-slate-700">${s.nisn}</td>
        <td class="py-3 px-4 text-slate-900 font-bold">${s.nama}</td>
        <td class="py-3 px-4 text-center">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${s.jk === 'L' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}">
            ${s.jk === 'L' ? 'L' : 'P'}
          </span>
        </td>
        <td class="py-3 px-4"><span class="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold text-[11px]">${s.kelas}</span></td>
        <td class="py-3 px-4 text-slate-500">${s.ttl || '-'}</td>
        <td class="py-3 px-4 text-center">
          <div class="flex items-center justify-center space-x-1.5">
            <button onclick="editSiswa('${s.id}')" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Edit Data">
              <i class="fa-regular fa-pen-to-square"></i>
            </button>
            <button onclick="hapusSiswa('${s.id}')" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Hapus Siswa">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  const countInfo = document.getElementById('count-siswa-info');
  if (countInfo) {
    countInfo.textContent = `Menampilkan ${filtered.length} dari ${appData.siswa.length} siswa`;
  }
}

function openModalSiswa(isEdit = false) {
  document.getElementById('modal-siswa').classList.remove('hidden');
  document.getElementById('modal-siswa-title').textContent = isEdit ? 'Edit Data Siswa' : 'Tambah Siswa Baru';
}

function closeModalSiswa() {
  document.getElementById('modal-siswa').classList.add('hidden');
  document.getElementById('form-siswa').reset();
  document.getElementById('siswa-id').value = '';
}

function editSiswa(id) {
  const s = appData.siswa.find(item => item.id === id);
  if (!s) return;

  document.getElementById('siswa-id').value = s.id;
  document.getElementById('siswa-nisn').value = s.nisn;
  document.getElementById('siswa-nama').value = s.nama;
  document.getElementById('siswa-jk').value = s.jk;
  document.getElementById('siswa-kelas').value = s.kelas;
  document.getElementById('siswa-ttl').value = s.ttl || '';

  openModalSiswa(true);
}

function hapusSiswa(id) {
  const s = appData.siswa.find(item => item.id === id);
  if (!s) return;

  if (confirm(`Hapus data siswa "${s.nama}"? Nilai yang terkait juga akan dihapus.`)) {
    appData.siswa = appData.siswa.filter(item => item.id !== id);
    Object.keys(appData.nilai).forEach(key => {
      if (key.startsWith(`${id}_`)) {
        delete appData.nilai[key];
      }
    });

    saveData();
    renderTabelSiswa();
    populateSelectLoginSiswa();
    showToast('Data siswa berhasil dihapus.', 'warning');
  }
}

// ================= TAB 3: MATA PELAJARAN & BOBOT =================
function populateFormBobot() {
  const t = document.getElementById('bobot-tugas');
  const u = document.getElementById('bobot-uts');
  const ua = document.getElementById('bobot-uas');
  if (t && u && ua) {
    t.value = appData.bobot.tugas;
    u.value = appData.bobot.uts;
    ua.value = appData.bobot.uas;
    checkTotalBobot();
  }
}

function checkTotalBobot() {
  const t = parseInt(document.getElementById('bobot-tugas').value) || 0;
  const uts = parseInt(document.getElementById('bobot-uts').value) || 0;
  const uas = parseInt(document.getElementById('bobot-uas').value) || 0;
  const total = t + uts + uas;

  const indicator = document.getElementById('total-bobot-indicator');
  if (indicator) {
    indicator.textContent = `${total}%`;
    if (total === 100) {
      indicator.className = 'font-bold text-emerald-600 text-sm';
    } else {
      indicator.className = 'font-bold text-rose-600 text-sm';
    }
  }
  return total;
}

function renderTabelMapel() {
  const tbody = document.getElementById('tbody-mapel');
  if (!tbody) return;
  tbody.innerHTML = '';

  appData.mapel.forEach((m) => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-50 transition border-b border-slate-100';
    tr.innerHTML = `
      <td class="py-3 px-4 font-mono font-bold text-indigo-700">${m.kode}</td>
      <td class="py-3 px-4 font-bold text-slate-800">${m.nama}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded text-[10px] font-semibold ${m.kategori === 'Umum' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">
          ${m.kategori}
        </span>
      </td>
      <td class="py-3 px-4 text-center font-bold text-slate-700">${m.kkm}</td>
      <td class="py-3 px-4 text-slate-500">${m.guru}</td>
      <td class="py-3 px-4 text-center">
        <div class="flex items-center justify-center space-x-1.5">
          <button onclick="editMapel('${m.id}')" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Edit Mapel">
            <i class="fa-regular fa-pen-to-square"></i>
          </button>
          <button onclick="hapusMapel('${m.id}')" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Hapus Mapel">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openModalMapel(isEdit = false) {
  document.getElementById('modal-mapel').classList.remove('hidden');
  document.getElementById('modal-mapel-title').textContent = isEdit ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran';
}

function closeModalMapel() {
  document.getElementById('modal-mapel').classList.add('hidden');
  document.getElementById('form-mapel').reset();
  document.getElementById('mapel-id').value = '';
}

function editMapel(id) {
  const m = appData.mapel.find(item => item.id === id);
  if (!m) return;

  document.getElementById('mapel-id').value = m.id;
  document.getElementById('mapel-kode').value = m.kode;
  document.getElementById('mapel-nama').value = m.nama;
  document.getElementById('mapel-kategori').value = m.kategori;
  document.getElementById('mapel-kkm').value = m.kkm;
  document.getElementById('mapel-guru').value = m.guru;

  openModalMapel(true);
}

function hapusMapel(id) {
  const m = appData.mapel.find(item => item.id === id);
  if (!m) return;

  if (confirm(`Hapus mata pelajaran "${m.nama}"? Nilai siswa terkait mapel ini juga akan dihapus.`)) {
    appData.mapel = appData.mapel.filter(item => item.id !== id);
    Object.keys(appData.nilai).forEach(key => {
      if (key.endsWith(`_${id}`)) {
        delete appData.nilai[key];
      }
    });

    saveData();
    renderTabelMapel();
    populateSelectMapelNilai();
    showToast('Mata pelajaran berhasil dihapus.', 'warning');
  }
}

// ================= TAB 4: INPUT & OLAH NILAI =================
function populateSelectMapelNilai() {
  const sel = document.getElementById('select-mapel-nilai');
  if (!sel) return;
  sel.innerHTML = '';
  appData.mapel.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = `${m.kode} - ${m.nama}`;
    sel.appendChild(opt);
  });
}

function renderInputNilai() {
  const selMapel = document.getElementById('select-mapel-nilai');
  const selKelas = document.getElementById('select-kelas-nilai');
  if (!selMapel || !selKelas) return;

  const selMapelId = selMapel.value || (appData.mapel[0] ? appData.mapel[0].id : null);
  const kelasVal = selKelas.value;

  if (!selMapelId) return;

  const currentMapel = appData.mapel.find(m => m.id === selMapelId);
  if (currentMapel) {
    document.getElementById('info-kkm').textContent = currentMapel.kkm;
    document.getElementById('info-guru').textContent = currentMapel.guru;
  }

  const tbody = document.getElementById('tbody-input-nilai');
  tbody.innerHTML = '';

  const siswaList = appData.siswa.filter(s => s.kelas === kelasVal);

  if (siswaList.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" class="py-6 text-center text-slate-400 text-xs">
          Belum ada siswa di ${kelasVal}.
        </td>
      </tr>
    `;
    return;
  }

  siswaList.forEach((s, index) => {
    const key = `${s.id}_${selMapelId}`;
    const score = appData.nilai[key] || { tugas: 0, uts: 0, uas: 0, catatan: '' };

    const na = hitungNilaiAkhir(score.tugas, score.uts, score.uas);
    const predikatObj = getPredikat(na);
    const isTuntas = na >= (currentMapel ? currentMapel.kkm : 75);

    const tr = document.createElement('tr');
    tr.id = `row-score-${s.id}`;
    tr.className = 'hover:bg-slate-50 transition border-b border-slate-100';
    tr.innerHTML = `
      <td class="py-3 px-3 text-center text-slate-400">${index + 1}</td>
      <td class="py-3 px-4 font-bold text-slate-800">
        ${s.nama}
        <span class="block text-[10px] text-slate-400 font-mono font-normal">NISN: ${s.nisn}</span>
      </td>
      <td class="py-2 px-2 text-center">
        <input type="number" min="0" max="100" value="${score.tugas}" 
          class="score-input input-tugas w-20 text-center py-1.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          data-siswa="${s.id}" data-type="tugas" oninput="liveRecalculateRow('${s.id}')">
      </td>
      <td class="py-2 px-2 text-center">
        <input type="number" min="0" max="100" value="${score.uts}" 
          class="score-input input-uts w-20 text-center py-1.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          data-siswa="${s.id}" data-type="uts" oninput="liveRecalculateRow('${s.id}')">
      </td>
      <td class="py-2 px-2 text-center">
        <input type="number" min="0" max="100" value="${score.uas}" 
          class="score-input input-uas w-20 text-center py-1.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          data-siswa="${s.id}" data-type="uas" oninput="liveRecalculateRow('${s.id}')">
      </td>
      <td class="py-2 px-2 text-center font-extrabold text-sm text-indigo-700 font-mono" id="na-${s.id}">
        ${na.toFixed(1)}
      </td>
      <td class="py-2 px-2 text-center font-bold" id="predikat-${s.id}">
        <span class="px-2 py-0.5 rounded text-xs ${predikatObj.kode === 'A' ? 'bg-emerald-100 text-emerald-800' : predikatObj.kode === 'B' ? 'bg-indigo-100 text-indigo-800' : predikatObj.kode === 'C' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}">
          ${predikatObj.kode}
        </span>
      </td>
      <td class="py-2 px-2 text-center" id="status-${s.id}">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${isTuntas ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}">
          ${isTuntas ? 'Tuntas' : 'Remedial'}
        </span>
      </td>
      <td class="py-2 px-4">
        <input type="text" value="${score.catatan || generateDeskripsiCapaian(predikatObj.kode, currentMapel ? currentMapel.nama : '')}" 
          class="input-catatan w-full py-1.5 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          data-siswa="${s.id}">
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function liveRecalculateRow(siswaId) {
  const row = document.getElementById(`row-score-${siswaId}`);
  if (!row) return;

  const tugas = parseFloat(row.querySelector('.input-tugas').value) || 0;
  const uts = parseFloat(row.querySelector('.input-uts').value) || 0;
  const uas = parseFloat(row.querySelector('.input-uas').value) || 0;

  const na = hitungNilaiAkhir(tugas, uts, uas);
  const predikatObj = getPredikat(na);

  const selMapelId = document.getElementById('select-mapel-nilai').value;
  const currentMapel = appData.mapel.find(m => m.id === selMapelId);
  const kkm = currentMapel ? currentMapel.kkm : 75;
  const isTuntas = na >= kkm;

  // Update NA cell
  document.getElementById(`na-${siswaId}`).textContent = na.toFixed(1);

  // Update Predikat cell
  const predBadge = predikatObj.kode === 'A' ? 'bg-emerald-100 text-emerald-800' :
                    predikatObj.kode === 'B' ? 'bg-indigo-100 text-indigo-800' :
                    predikatObj.kode === 'C' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800';
  document.getElementById(`predikat-${siswaId}`).innerHTML = `<span class="px-2 py-0.5 rounded text-xs ${predBadge}">${predikatObj.kode}</span>`;

  // Update Status cell
  const statusBadge = isTuntas ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200';
  document.getElementById(`status-${siswaId}`).innerHTML = `<span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusBadge}">${isTuntas ? 'Tuntas' : 'Remedial'}</span>`;
}

function simpanSemuaNilai() {
  const selMapelId = document.getElementById('select-mapel-nilai').value;
  const selKelas = document.getElementById('select-kelas-nilai').value;
  const siswaList = appData.siswa.filter(s => s.kelas === selKelas);

  siswaList.forEach(s => {
    const row = document.getElementById(`row-score-${s.id}`);
    if (row) {
      const tugas = parseFloat(row.querySelector('.input-tugas').value) || 0;
      const uts = parseFloat(row.querySelector('.input-uts').value) || 0;
      const uas = parseFloat(row.querySelector('.input-uas').value) || 0;
      const catatan = row.querySelector('.input-catatan').value;

      appData.nilai[`${s.id}_${selMapelId}`] = {
        tugas: tugas,
        uts: uts,
        uas: uas,
        catatan: catatan
      };
    }
  });

  saveData();
  showToast('Semua nilai pada formulir berhasil disimpan!', 'success');
}

// ================= TAB 5: CETAK E-RAPOR =================
function populateSelectSiswaRapor() {
  const sel = document.getElementById('select-siswa-rapor');
  if (!sel) return;
  const currentVal = sel.value;
  sel.innerHTML = '';

  appData.siswa.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.nama} (${s.kelas}) - NISN: ${s.nisn}`;
    sel.appendChild(opt);
  });

  if (currentUser.role === 'siswa') {
    sel.value = currentUser.id;
  } else if (currentVal && appData.siswa.some(s => s.id === currentVal)) {
    sel.value = currentVal;
  }
}

function renderRaporSiswa() {
  let targetSiswaId = '';

  if (currentUser.role === 'siswa') {
    targetSiswaId = currentUser.id;
  } else {
    const sel = document.getElementById('select-siswa-rapor');
    targetSiswaId = sel ? sel.value : '';
    if (!targetSiswaId && appData.siswa.length > 0) {
      targetSiswaId = appData.siswa[0].id;
    }
  }

  if (!targetSiswaId) return;

  const siswa = appData.siswa.find(s => s.id === targetSiswaId);
  if (!siswa) return;

  // Header Biodata
  document.getElementById('rapor-nama').textContent = siswa.nama;
  document.getElementById('rapor-nisn').textContent = `${siswa.nisn} / 252610${siswa.id.replace('S','')}`;
  document.getElementById('rapor-kelas').textContent = `${siswa.kelas} (Fase E)`;

  // Tabel Nilai Mapel
  const tbody = document.getElementById('rapor-tbody-nilai');
  tbody.innerHTML = '';

  let totalNA = 0;
  let countMapel = 0;

  appData.mapel.forEach((m, idx) => {
    const score = appData.nilai[`${siswa.id}_${m.id}`] || { tugas: 0, uts: 0, uas: 0, catatan: '' };
    const na = hitungNilaiAkhir(score.tugas, score.uts, score.uas);
    const pred = getPredikat(na);
    const desc = score.catatan || generateDeskripsiCapaian(pred.kode, m.nama);

    totalNA += na;
    countMapel++;

    const tr = document.createElement('tr');
    tr.className = 'border-b border-slate-300';
    tr.innerHTML = `
      <td class="border border-slate-300 py-1.5 px-2 text-center">${idx + 1}</td>
      <td class="border border-slate-300 py-1.5 px-4 font-semibold text-slate-800">${m.nama}</td>
      <td class="border border-slate-300 py-1.5 px-2 text-center text-slate-600">${m.kkm}</td>
      <td class="border border-slate-300 py-1.5 px-2 text-center font-bold font-mono ${na < m.kkm ? 'text-rose-600' : 'text-slate-900'}">${na.toFixed(1)}</td>
      <td class="border border-slate-300 py-1.5 px-2 text-center font-bold">${pred.kode}</td>
      <td class="border border-slate-300 py-1.5 px-4 text-[11px] leading-relaxed text-slate-700">${desc}</td>
    `;
    tbody.appendChild(tr);
  });

  const avgRapor = countMapel > 0 ? (totalNA / countMapel).toFixed(1) : 0;
  const overallPred = getPredikat(parseFloat(avgRapor));

  document.getElementById('rapor-rata-nilai').textContent = avgRapor;
  document.getElementById('rapor-rata-predikat').textContent = `${overallPred.kode} (${overallPred.ket})`;
  document.getElementById('rapor-rata-status').textContent = avgRapor >= 75 ? 'Memenuhi Standar Kelulusan Capaian Belajar Semester' : 'Perlu Peningkatan Belajar';

  // Catatan Wali Kelas dinamis
  const noteBox = document.getElementById('rapor-catatan-wali');
  if (avgRapor >= 88) {
    noteBox.textContent = `"Ananda ${siswa.nama} menunjukkan pencapaian akademik yang istimewa dan kedisiplinan yang tinggi. Pertahankan prestasi gemilang ini di semester mendatang."`;
  } else if (avgRapor >= 78) {
    noteBox.textContent = `"Ananda ${siswa.nama} menyelesaikan semester ini dengan capaian yang sangat baik. Tingkatkan fokus dan eksplorasi materi pada mata pelajaran peminatan."`;
  } else {
    noteBox.textContent = `"Ananda ${siswa.nama} telah menyelesaikan pembelajaran dengan cukup baik. Dianjurkan untuk meningkatkan ketertiban pengumpulan tugas mandiri dan kehadiran remedial."`;
  }
}

// ================= EVENT LISTENERS & SETUP =================
function initEventListeners() {
  // Navigation Tabs
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      switchTab(target);
    });
  });

  // Backup & Reset Buttons
  const btnExport = document.getElementById('btn-export-data');
  const btnReset = document.getElementById('btn-reset-data');
  if (btnExport) btnExport.addEventListener('click', exportData);
  if (btnReset) btnReset.addEventListener('click', resetToDefault);

  // Search & Filter Siswa
  const searchSiswa = document.getElementById('search-siswa');
  const filterSiswa = document.getElementById('filter-kelas-siswa');
  if (searchSiswa) searchSiswa.addEventListener('input', renderTabelSiswa);
  if (filterSiswa) filterSiswa.addEventListener('change', renderTabelSiswa);

  // Form Siswa
  const formSiswa = document.getElementById('form-siswa');
  if (formSiswa) {
    formSiswa.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('siswa-id').value;
      const nisn = document.getElementById('siswa-nisn').value.trim();
      const nama = document.getElementById('siswa-nama').value.trim();
      const jk = document.getElementById('siswa-jk').value;
      const kelas = document.getElementById('siswa-kelas').value;
      const ttl = document.getElementById('siswa-ttl').value.trim();

      if (id) {
        const s = appData.siswa.find(item => item.id === id);
        if (s) {
          s.nisn = nisn;
          s.nama = nama;
          s.jk = jk;
          s.kelas = kelas;
          s.ttl = ttl;
          showToast('Data siswa berhasil diperbarui!', 'success');
        }
      } else {
        const newId = 'S' + String(Date.now()).slice(-4);
        appData.siswa.push({ id: newId, nisn, nama, jk, kelas, ttl });

        appData.mapel.forEach(m => {
          appData.nilai[`${newId}_${m.id}`] = { tugas: 80, uts: 80, uas: 80, catatan: '' };
        });
        showToast('Siswa baru berhasil ditambahkan!', 'success');
      }

      saveData();
      closeModalSiswa();
      renderTabelSiswa();
      populateSelectLoginSiswa();
    });
  }

  // Bobot Form
  const bTugas = document.getElementById('bobot-tugas');
  const bUts = document.getElementById('bobot-uts');
  const bUas = document.getElementById('bobot-uas');
  const formBobot = document.getElementById('form-bobot');

  if (bTugas) bTugas.addEventListener('input', checkTotalBobot);
  if (bUts) bUts.addEventListener('input', checkTotalBobot);
  if (bUas) bUas.addEventListener('input', checkTotalBobot);

  if (formBobot) {
    formBobot.addEventListener('submit', (e) => {
      e.preventDefault();
      const total = checkTotalBobot();
      if (total !== 100) {
        alert(`Total persentase bobot harus pas 100%! Saat ini terhitung: ${total}%`);
        return;
      }

      appData.bobot.tugas = parseInt(document.getElementById('bobot-tugas').value);
      appData.bobot.uts = parseInt(document.getElementById('bobot-uts').value);
      appData.bobot.uas = parseInt(document.getElementById('bobot-uas').value);

      saveData();
      showToast('Konfigurasi bobot penilaian berhasil disimpan!', 'success');
    });
  }

  // Form Mapel
  const formMapel = document.getElementById('form-mapel');
  if (formMapel) {
    formMapel.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('mapel-id').value;
      const kode = document.getElementById('mapel-kode').value.trim().toUpperCase();
      const nama = document.getElementById('mapel-nama').value.trim();
      const kategori = document.getElementById('mapel-kategori').value;
      const kkm = parseInt(document.getElementById('mapel-kkm').value) || 75;
      const guru = document.getElementById('mapel-guru').value.trim();

      if (id) {
        const m = appData.mapel.find(item => item.id === id);
        if (m) {
          m.kode = kode;
          m.nama = nama;
          m.kategori = kategori;
          m.kkm = kkm;
          m.guru = guru;
          showToast('Mata pelajaran berhasil diperbarui!', 'success');
        }
      } else {
        const newId = 'M' + String(Date.now()).slice(-4);
        appData.mapel.push({ id: newId, kode, nama, kategori, kkm, guru });

        appData.siswa.forEach(s => {
          appData.nilai[`${s.id}_${newId}`] = { tugas: 80, uts: 80, uas: 80, catatan: '' };
        });
        showToast('Mata pelajaran baru berhasil ditambahkan!', 'success');
      }

      saveData();
      closeModalMapel();
      renderTabelMapel();
      populateSelectMapelNilai();
    });
  }

  // Selectors in Nilai tab
  const selMapelNilai = document.getElementById('select-mapel-nilai');
  const selKelasNilai = document.getElementById('select-kelas-nilai');
  if (selMapelNilai) selMapelNilai.addEventListener('change', renderInputNilai);
  if (selKelasNilai) selKelasNilai.addEventListener('change', renderInputNilai);

  // Form Login Admin Submit
  const formLoginAdmin = document.getElementById('form-login-admin');
  if (formLoginAdmin) {
    formLoginAdmin.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('login-admin-user').value.trim();
      const pass = document.getElementById('login-admin-pass').value;
      loginAsAdmin(user, pass);
    });
  }

  // Form Login Siswa Submit
  const formLoginSiswa = document.getElementById('form-login-siswa');
  if (formLoginSiswa) {
    formLoginSiswa.addEventListener('submit', (e) => {
      e.preventDefault();
      const siswaId = document.getElementById('login-siswa-select').value;
      const pass = document.getElementById('login-siswa-pass').value;
      loginAsSiswa(siswaId, pass);
    });
  }
}

// ================= INITIALIZE APP =================
function initApp() {
  loadData();
  initEventListeners();
  populateSelectMapelNilai();
  populateFormBobot();
  populateSelectLoginSiswa();
  applyUserPermissions();
  
  // Close login modal initially if session exists
  closeModalLogin();
}

// Jalankan saat dokumen siap
document.addEventListener('DOMContentLoaded', initApp);
