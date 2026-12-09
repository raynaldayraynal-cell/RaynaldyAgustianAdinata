// Ambil elemen form, input field, dan elemen pesan di halaman
const formKontak = document.getElementById("contactForm");
const inputNama = document.getElementById("nama");
const inputEmail = document.getElementById("email");
const inputPesan = document.getElementById("pesan");

const errorNama = document.getElementById("errorNama");
const errorEmail = document.getElementById("errorEmail");
const errorPesan = document.getElementById("errorPesan");
const pesanSukses = document.getElementById("pesanSukses");

// Ketentuan 2: Validasi Nama (tampilkan pesan error di halaman jika kosong)
function cekNama() {
    if (inputNama.value.trim() === "") {
        errorNama.textContent = "Nama wajib diisi!"; // Ketentuan 5: lewat textContent di halaman
        inputNama.classList.add("input-error");
        return false;
    } else {
        errorNama.textContent = "";
        inputNama.classList.remove("input-error");
        return true;
    }
}

// Ketentuan 3: Validasi Email (kosong ATAU tidak mengandung karakter '@')
function cekEmail() {
    const nilaiEmail = inputEmail.value.trim();
    if (nilaiEmail === "" || !nilaiEmail.includes("@")) {
        errorEmail.textContent = "Email wajib diisi dan harus mengandung karakter '@'!"; // Ketentuan 5
        inputEmail.classList.add("input-error");
        return false;
    } else {
        errorEmail.textContent = "";
        inputEmail.classList.remove("input-error");
        return true;
    }
}

// Ketentuan 4: Validasi Pesan (kosong ATAU kurang dari 10 karakter)
function cekPesan() {
    const nilaiPesan = inputPesan.value.trim();
    if (nilaiPesan === "" || nilaiPesan.length < 10) {
        errorPesan.textContent = "Pesan wajib diisi dan minimal 10 karakter!"; // Ketentuan 5
        inputPesan.classList.add("input-error");
        return false;
    } else {
        errorPesan.textContent = "";
        inputPesan.classList.remove("input-error");
        return true;
    }
}

// Ketentuan 7: Event tambahan selain submit ('change' saat pindah field)
inputNama.addEventListener("change", cekNama);
inputEmail.addEventListener("change", cekEmail);
inputPesan.addEventListener("change", cekPesan);

// Ketentuan 1: Event listener submit pada form + event.preventDefault() di awal handler
formKontak.addEventListener("submit", function(event) {
    event.preventDefault(); // Mencegah reload halaman saat form disubmit

    // Sembunyikan pesan sukses sebelumnya jika user mengirim ulang
    pesanSukses.style.display = "none";

    // Jalankan validasi semua field (Ketentuan 2, 3, 4)
    const namaValid = cekNama();
    const emailValid = cekEmail();
    const pesanValid = cekPesan();

    // Ketentuan 6: Jika SEMUA field valid, hapus sisa pesan error & tampilkan pesan/alert sukses
    if (namaValid && emailValid && pesanValid) {
        // Pastikan semua pesan error bersih
        errorNama.textContent = "";
        errorEmail.textContent = "";
        errorPesan.textContent = "";
        inputNama.classList.remove("input-error");
        inputEmail.classList.remove("input-error");
        inputPesan.classList.remove("input-error");

        // Tampilkan pesan sukses di halaman & notifikasi alert
        pesanSukses.textContent = "Pesan berhasil dikirim!";
        pesanSukses.style.display = "block";
        alert("Pesan berhasil dikirim!");

        // Kosongkan kembali form
        formKontak.reset();
    }
});