const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;

    document.getElementById("pesan").textContent =
        "Terima kasih, " + nama + "! Sudah mengunjungi website saya.";

    form.reset();
});