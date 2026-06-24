/* =========================================================================
   FUNGSI INTERAKSI TEMPLATE
========================================================================= */

// 1. Interaksi Tombol "+" pada Menu
// ✏️ [GANTI: Nomor WhatsApp Tujuan Pemesanan]
const nomorWhatsAppUMKM = "62895605274321"; 

document.addEventListener("DOMContentLoaded", () => {
    const tombolPesan = document.querySelectorAll(".btn-pesan");

    tombolPesan.forEach(tombol => {
        tombol.addEventListener("click", function() {
            // Mengambil nama item dari atribut data-item yang kita set di HTML
            const namaItem = this.getAttribute("data-item");
            
            // ✏️ [GANTI: Format Pesan WhatsApp]
            const pesan = `Halo, saya ingin memesan menu: ${namaItem}. Apakah tersedia?`;
            
            // Membuka tab baru langsung menuju WhatsApp
            const urlWhatsApp = `https://wa.me/${nomorWhatsAppUMKM}?text=${encodeURIComponent(pesan)}`;
            window.open(urlWhatsApp, "_blank");
        });
    });
});

// 2. Efek Scroll Navbar Sederhana (Opsional)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
    } else {
        nav.style.boxShadow = 'none';
    }
});