document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const resultCard = document.getElementById("resultCard");
  const closeResult = document.getElementById("closeResult");

  const namaInput = document.getElementById("nama");
  const nimInput = document.getElementById("nim");
  const alamatInput = document.getElementById("alamat");
  const angkatanInput = document.getElementById("angkatan");
  const tanggalInput = document.getElementById("tanggal");

  const resultNama = document.getElementById("resultNama");
  const resultNim = document.getElementById("resultNim");
  const resultPeminatan = document.getElementById("resultPeminatan");
  const resultAlamat = document.getElementById("resultAlamat");
  const resultAngkatan = document.getElementById("resultAngkatan");
  const resultTanggal = document.getElementById("resultTanggal");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = namaInput.value.trim();
    const nim = nimInput.value.trim();
    const alamat = alamatInput.value.trim();
    const angkatan = angkatanInput.value;
    const tanggal = tanggalInput.value;
    const peminatan = document.querySelector('input[name="peminatan"]:checked');

    if (!peminatan || !angkatan || !tanggal) {
      return;
    }

    resultNama.textContent = nama;
    resultNim.textContent = nim;
    resultPeminatan.textContent = peminatan.value;
    resultAlamat.textContent = alamat;
    resultAngkatan.textContent = angkatan;
    resultTanggal.textContent = formatTanggal(tanggal);

    resultCard.classList.remove("hidden");
    resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  closeResult.addEventListener("click", () => {
    resultCard.classList.add("hidden");
  });

  function formatTanggal(value) {
    const date = new Date(`${value}T00:00:00`);

    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }
});