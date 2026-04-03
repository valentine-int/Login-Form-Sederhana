// Ambil formnya
const form = document.getElementById("mform");

// Event saat form di-submit
form.addEventListener("submit", function(event) {
    event.preventDefault(); // agar tidak reload halaman

    // Ambil nilai input
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Cek sederhana
    if (username === "" || password === "") {
        alert("Isi semua bagian!");
    } else {
        alert("Login berhasil!");
    }
});