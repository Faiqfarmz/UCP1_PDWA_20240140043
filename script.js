document.addEventListener('DOMContentLoaded', () => {
    
    // --- Index (Home) ---
    const btnToHalaman2 = document.getElementById('btnToHalaman2');
    if (btnToHalaman2) {
        btnToHalaman2.addEventListener('click', () => {
            window.location.href = 'halaman2.html';
        });
    }

    const btnToHalaman3 = document.getElementById('btnToHalaman3');
    if (btnToHalaman3) {
        btnToHalaman3.addEventListener('click', () => {
            window.location.href = 'halaman3.html';
        });
    }

    // --- Halaman 2 (Form) ---
    const formPendaftaran = document.getElementById('formPendaftaran');
    if (formPendaftaran) {
        formPendaftaran.addEventListener('submit', (e) => {
            e.preventDefault(); // Mencegah reload halaman
            
            // Ambil data form 
            const nama = document.getElementById('nama').value;
            
            // Validasi sederhana
            if(nama.trim() === '') {
                alert('Tolong isi nama Anda terlebih dahulu!');
                return;
            }

            // Simulasi sukses dan pindah halaman
            alert(`Pendaftaran atas nama ${nama} berhasil disubmit!`);
            window.location.href = 'halaman3.html';
        });
    }

    const btnBackHome = document.getElementById('btnBackHome');
    if (btnBackHome) {
        btnBackHome.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // --- Halaman 3 (Success) ---
    const btnToInstagram = document.getElementById('btnToInstagram');
    if (btnToInstagram) {
        btnToInstagram.addEventListener('click', () => {
            window.location.href = 'https://www.instagram.com/faiqfarmz_/?hl=en';
        });
    }
});
