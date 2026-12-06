// Mengambil formulir dari HTML
const form = document.getElementById("formKontak");

// Mengambil tempat untuk menampilkan pesan
const pesan = document.getElementById("pesan");

// Menjalankan fungsi ketika formulir dikirim
form.addEventListener("submit", function(event) {

    // Mencegah halaman dimuat ulang
    event.preventDefault();

    // Mengambil nama yang dimasukkan
    const nama = document.getElementById("nama").value;

    // Menampilkan pesan
    pesan.textContent = "Terima kasih, " + nama +
        "! Pesan Anda berhasil dikirim.";

    // Mengosongkan formulir
    form.reset();
});