const titles = {
 dashboard:"Dashboard Guru",students:"Data Peserta Didik",teachers:"Data Guru",classes:"Kelas & Rombel",
 attendance:"Presensi Siswa",timetable:"Jadwal Pelajaran",calendar:"Kalender Pendidikan",cp:"Capaian Pembelajaran",
 tp:"Tujuan Pembelajaran",atp:"Alur Tujuan Pembelajaran",modules:"Modul Ajar",deep:"Pembelajaran Mendalam",
 journal:"Jurnal Mengajar",assessment:"Asesmen",grades:"Pengolahan Nilai",development:"Perkembangan Siswa",reports:"Rapor & Laporan"
};
document.querySelectorAll(".nav-item").forEach(btn => btn.addEventListener("click", () => {
 document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));
 btn.classList.add("active"); renderPage(btn.dataset.page);
 document.getElementById("sidebar").classList.remove("open");
}));
function renderPage(page){
 document.getElementById("pageTitle").textContent=titles[page]||"SIS-DAYA SUSILA";
 const content=document.getElementById("content");
 if(page==="dashboard"){content.innerHTML='<div class="welcome"><div><span class="eyebrow">SELAMAT DATANG</span><h1>Dashboard Guru</h1><p>Kelola administrasi kelas 1–6.</p></div><div class="welcome-icon">🎓</div></div>';return;}
 content.innerHTML=`<div class="panel"><h2>${titles[page]||page}</h2><p>Area modul ${titles[page]||page}. Form input, tabel data, filter, edit, hapus, dan cetak akan diaktifkan setelah pemetaan database lama serta autentikasi selesai.</p><div class="notice">Modul siap dikembangkan. Jangan masukkan data nyata pada mode demonstrasi.</div></div>`;
}
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
