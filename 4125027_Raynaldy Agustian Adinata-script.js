// Pastikan script berjalan setelah seluruh DOM siap agar handler selalu terpasang konsisten
document.addEventListener("DOMContentLoaded", function () {
    const formKontak = document.querySelector("#contactForm");
    const inputNama = document.querySelector("#nama");
    const inputEmail = document.querySelector("#email");
    const inputPesan = document.querySelector("#pesan");

    const errorNama = document.querySelector("#nama + .error");
    const errorEmail = document.querySelector("#email + .error");
    const errorPesan = document.querySelector("#pesan + .error");
    const pesanSukses = document.querySelector("#pesanSukses");

    // 1. Validasi Nama: benar untuk semua skenario (kosong maupun hanya spasi)
    function cekNama() {
        const nilaiNama = inputNama.value.trim();
        if (nilaiNama === "") {
            errorNama.textContent = "Nama wajib diisi!";
            inputNama.classList.add("input-error");
            return false;
        }
        errorNama.textContent = "";
        inputNama.classList.remove("input-error");
        return true;
    }

    // 2. Validasi Email: benar untuk semua skenario uji (kosong, tanpa '@', atau '@' di awal/akhir tanpa domain)
    function cekEmail() {
        const nilaiEmail = inputEmail.value.trim();
        const posisiAt = nilaiEmail.indexOf("@");

        if (nilaiEmail === "") {
            errorEmail.textContent = "Email wajib diisi!";
            inputEmail.classList.add("input-error");
            return false;
        } else if (posisiAt < 1 || posisiAt === nilaiEmail.length - 1 || nilaiEmail.includes(" ")) {
            errorEmail.textContent = "Format email tidak valid (harus mengandung '@' dengan nama & domain, mis. nama@email.com)!";
            inputEmail.classList.add("input-error");
            return false;
        }
        errorEmail.textContent = "";
        inputEmail.classList.remove("input-error");
        return true;
    }

    // 3. Validasi Pesan: batas panjang minimum 10 karakter konsisten + indikator sisa karakter
    function cekPesan() {
        const nilaiPesan = inputPesan.value.trim();
        if (nilaiPesan === "") {
            errorPesan.textContent = "Pesan wajib diisi!";
            inputPesan.classList.add("input-error");
            return false;
        } else if (nilaiPesan.length < 10) {
            errorPesan.textContent = `Pesan minimal 10 karakter (saat ini ${nilaiPesan.length}/10 karakter).`;
            inputPesan.classList.add("input-error");
            return false;
        }
        errorPesan.textContent = "";
        inputPesan.classList.remove("input-error");
        return true;
    }

    // 4. Event tambahan (nilai plus): 'change' saat pindah field & 'keyup' untuk koreksi langsung
    inputNama.addEventListener("change", cekNama);
    inputEmail.addEventListener("change", cekEmail);
    inputPesan.addEventListener("change", cekPesan);

    inputNama.addEventListener("keyup", cekNama);
    inputEmail.addEventListener("keyup", cekEmail);
    inputPesan.addEventListener("keyup", cekPesan);

    // 5. Submit handler dengan preventDefault() di baris paling awal
    formKontak.addEventListener("submit", function (event) {
        event.preventDefault(); // Mencegah reload halaman secara konsisten
        pesanSukses.style.display = "none";

        const namaValid = cekNama();
        const emailValid = cekEmail();
        const pesanValid = cekPesan();

        if (namaValid && emailValid && pesanValid) {
            errorNama.textContent = "";
            errorEmail.textContent = "";
            errorPesan.textContent = "";
            inputNama.classList.remove("input-error");
            inputEmail.classList.remove("input-error");
            inputPesan.classList.remove("input-error");

            pesanSukses.textContent = "Pesan berhasil dikirim! Terima kasih telah menghubungi Raynaldy.";
            pesanSukses.style.display = "block";
            alert("Pesan berhasil dikirim!");

            formKontak.reset();
        }
    });
});