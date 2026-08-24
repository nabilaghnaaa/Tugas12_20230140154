# Tugas 11 — JavaScript HTML DOM

## Pendaftaran Peminatan Mahasiswa

Repository ini dibuat untuk memenuhi **Tugas Praktikum 11 Web Design Development — Information Technology UMY** dengan materi **JavaScript HTML DOM pada HTML Form**.

Praktikum ini menerapkan JavaScript DOM untuk membaca data dari form kemudian menampilkan kembali data tersebut pada halaman web tanpa melakukan reload halaman.

## Identitas Tugas

| Keterangan | Detail |
|---|---|
| Mata Kuliah | Web Design Development |
| Materi | JavaScript HTML DOM |
| Tugas | Praktikum 11 |
| NIM | 20230140154 |
| Nama Repository | `Tugas11_20230140154` |
| Teknologi | HTML, CSS, JavaScript |

## Tujuan

Tugas ini dibuat untuk menerapkan konsep **Document Object Model (DOM)** pada form HTML. Berdasarkan Modul 11, mahasiswa diminta untuk menambahkan **select dropdown** dan **date**, kemudian menampilkan data dari atribut select form dan atribut tanggal menggunakan HTML DOM.

## Fitur

Website ini memiliki beberapa bagian utama:

- Input nama lengkap.
- Input NIM.
- Pilihan peminatan menggunakan radio button.
- Input alamat menggunakan textarea.
- **Select dropdown Angkatan.**
- **Input tanggal dengan tipe `date`.**
- Tombol **Tampilkan Data** untuk memproses form.
- Hasil input ditampilkan kembali menggunakan JavaScript DOM.
- Nilai dari **select Angkatan** ditampilkan pada bagian hasil.
- Nilai dari **tanggal** ditampilkan pada bagian hasil dalam format yang lebih mudah dibaca.
- Tombol untuk menutup hasil input.
- Tampilan responsive sehingga dapat digunakan pada desktop maupun perangkat mobile.

## Penerapan JavaScript HTML DOM

JavaScript digunakan untuk mengambil elemen HTML berdasarkan `id`, membaca nilai form, kemudian mengubah isi elemen hasil menggunakan DOM.

### 1. Mengambil data Angkatan dari select

Elemen select diambil menggunakan `getElementById()`:

```javascript
const angkatanInput = document.getElementById("angkatan");
const angkatan = angkatanInput.value;
```

Nilai yang diperoleh kemudian ditampilkan pada elemen hasil:

```javascript
resultAngkatan.textContent = angkatan;
```

Dengan demikian, pilihan pengguna pada **select dropdown Angkatan** dapat dibaca dan ditampilkan kembali melalui JavaScript DOM.

### 2. Mengambil data tanggal

Elemen tanggal juga diakses menggunakan DOM:

```javascript
const tanggalInput = document.getElementById("tanggal");
const tanggal = tanggalInput.value;
```

Nilai tanggal kemudian ditampilkan pada halaman:

```javascript
resultTanggal.textContent = formatTanggal(tanggal);
```

Fungsi `formatTanggal()` digunakan agar tanggal yang awalnya berbentuk `YYYY-MM-DD` dapat ditampilkan dalam format yang lebih mudah dibaca, misalnya `25 Agustus 2026`.

### 3. Mengambil pilihan peminatan

Pilihan radio button dibaca menggunakan selector berdasarkan atribut `name`:

```javascript
const peminatan = document.querySelector('input[name="peminatan"]:checked');
```

Nilai tersebut kemudian ditampilkan menggunakan:

```javascript
resultPeminatan.textContent = peminatan.value;
```

### 4. Menampilkan hasil tanpa reload halaman

Saat form dikirim, event submit dicegah menggunakan:

```javascript
event.preventDefault();
```

Setelah itu seluruh data dimasukkan ke elemen hasil menggunakan `textContent`, kemudian bagian hasil yang sebelumnya tersembunyi ditampilkan.

## Struktur Project

```text
Tugas11_20230140154/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

### `index.html`

Berisi struktur halaman dan form input mahasiswa. Form mencakup nama, NIM, peminatan, alamat, angkatan, dan tanggal.

### `style.css`

Mengatur tampilan halaman agar memiliki identitas visual yang sederhana dan editorial, serta tetap responsive pada berbagai ukuran layar.

### `script.js`

Berisi logika JavaScript untuk membaca data form menggunakan HTML DOM dan menampilkan hasil input.

### `README.md`

Dokumentasi project dan penjelasan penerapan tugas Praktikum 11.

## Tampilan Website

### Form Pendaftaran

Screenshot hasil run website dapat diletakkan di bawah ini:

![Pendaftaran](aset/image.png)

### Hasil Data

Screenshot ketika data berhasil ditampilkan:

![Hasil Pendaftaran](aset/image-2.png)

## Cara Menjalankan Project

### Menjalankan menggunakan browser

1. Download atau clone repository.
2. Buka folder project.
3. Jalankan file `index.html` menggunakan browser.
4. Isi seluruh data pada form.
5. Pilih **Angkatan** melalui select dropdown.
6. Pilih **Tanggal** menggunakan input date.
7. Pilih salah satu bidang peminatan.
8. Klik **Tampilkan Data**.
9. Hasil input akan muncul pada bagian **Hasil Pendaftaran**.

### Menjalankan menggunakan Visual Studio Code

Project dapat dijalankan menggunakan ekstensi **Live Server** pada Visual Studio Code.

1. Buka folder project di Visual Studio Code.
2. Buka `index.html`.
3. Klik kanan file `index.html`.
4. Pilih **Open with Live Server**.
5. Website akan terbuka pada browser.

## Contoh Alur Penggunaan

```text
Pengguna mengisi form
        ↓
Memilih peminatan
        ↓
Memilih angkatan
        ↓
Memilih tanggal
        ↓
Klik "Tampilkan Data"
        ↓
JavaScript membaca elemen DOM
        ↓
Data ditampilkan pada bagian hasil
```

## Teknologi yang Digunakan

### HTML

HTML digunakan untuk membangun struktur halaman dan elemen form.

### CSS

CSS digunakan untuk mengatur layout, warna, tipografi, spacing, form, hasil input, dan responsive design.

### JavaScript

JavaScript digunakan untuk mengakses serta memanipulasi elemen HTML melalui DOM.

Konsep DOM yang digunakan antara lain:

- `document.getElementById()`
- `document.querySelector()`
- `element.value`
- `element.textContent`
- `classList.add()`
- `classList.remove()`
- `addEventListener()`

## Ketentuan Tugas yang Dipenuhi

| Ketentuan | Status |
|---|---|
| Membuat `index.html` | ✅ |
| Menambahkan select dropdown | ✅ |
| Menambahkan input tanggal | ✅ |
| Menampilkan data select menggunakan DOM | ✅ |
| Menampilkan data tanggal menggunakan DOM | ✅ |
| Membuat tampilan hasil input | ✅ |
| Memodifikasi tampilan sesuai kreativitas | ✅ |
| Menggunakan JavaScript HTML DOM | ✅ |
| Menyiapkan project untuk GitHub | ✅ |
| Menyiapkan README | ✅ |
| Menyediakan screenshot hasil run | ✅ |
| Menyiapkan GitHub Pages | ✅ |

## GitHub

Repository:

`https://github.com/nabilaghnaaa/Tugas12_20230140154.git`

## GitHub Pages

GitHub Pages: `https://nabilaghnaaa.github.io/Tugas12_20230140154/`

## Penutup

Project ini merupakan implementasi sederhana JavaScript HTML DOM pada sebuah form pendaftaran peminatan mahasiswa. Fokus utama tugas adalah membaca data form, khususnya **select dropdown Angkatan** dan **input Date**, kemudian menampilkan data tersebut kembali ke halaman menggunakan JavaScript DOM.
