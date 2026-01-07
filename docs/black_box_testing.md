# Dokumen Pengujian Black Box Testing
## Aplikasi SIMTUG (Sistem Informasi Manajemen Tugas)

---

## 1. Informasi Umum

| **Atribut**           | **Keterangan**                                                      |
| --------------------- | ------------------------------------------------------------------- |
| **Nama Aplikasi**     | SIMTUG (Sistem Informasi Manajemen Tugas)                           |
| **Modul yang Diuji**  | 1. Dashboard<br>2. Mata Kuliah<br>3. Tugas<br>4. Kalender           |
| **Metode Pengujian**  | Black Box Testing                                                   |
| **Teknik Pengujian**  | Equivalence Partitioning, Boundary Value Analysis, Negative Testing |
| **Penguji**           | Sulfikar                                                            |
| **Tanggal Pengujian** | 5 Januari 2026                                                      |

---

## 2. Daftar Functional Requirement

### 2.1 Modul Dashboard

| **FR ID**  | **Deskripsi Functional Requirement**                                   |
| ---------- | ---------------------------------------------------------------------- |
| FR-DASH-01 | Sistem harus menampilkan total jumlah tugas pengguna                   |
| FR-DASH-02 | Sistem harus menampilkan jumlah tugas selesai                          |
| FR-DASH-03 | Sistem harus menampilkan jumlah tugas yang sedang dikerjakan           |
| FR-DASH-04 | Sistem harus menampilkan jumlah tugas mendesak (deadline dalam 3 hari) |
| FR-DASH-05 | Sistem harus menampilkan daftar 5 tugas mendatang                      |

### 2.2 Modul Mata Kuliah

| **FR ID** | **Deskripsi Functional Requirement**                                                          |
| --------- | --------------------------------------------------------------------------------------------- |
| FR-MK-01  | Sistem harus menampilkan daftar mata kuliah milik pengguna                                    |
| FR-MK-02  | Sistem harus menampilkan statistik tugas per mata kuliah (total, selesai, aktif)              |
| FR-MK-03  | Sistem harus dapat menambahkan mata kuliah baru dengan validasi nama minimal 2 karakter       |
| FR-MK-04  | Sistem harus dapat menambahkan mata kuliah baru dengan validasi nama dosen minimal 2 karakter |
| FR-MK-05  | Sistem harus menyimpan jumlah SKS dengan nilai default 3                                      |

### 2.3 Modul Tugas

| **FR ID** | **Deskripsi Functional Requirement**                                                |
| --------- | ----------------------------------------------------------------------------------- |
| FR-TGS-01 | Sistem harus menampilkan daftar tugas milik pengguna                                |
| FR-TGS-02 | Sistem harus dapat memfilter tugas berdasarkan status (aktif/selesai)               |
| FR-TGS-03 | Sistem harus dapat mencari tugas berdasarkan judul                                  |
| FR-TGS-04 | Sistem harus dapat menambahkan tugas baru dengan validasi judul wajib diisi         |
| FR-TGS-05 | Sistem harus dapat menambahkan tugas baru dengan validasi mata kuliah wajib dipilih |
| FR-TGS-06 | Sistem harus dapat menambahkan tugas baru dengan validasi tenggat waktu wajib diisi |
| FR-TGS-07 | Sistem harus menampilkan detail tugas                                               |
| FR-TGS-08 | Sistem harus dapat mengubah status tugas (Belum Mulai/Dikerjakan/Selesai)           |
| FR-TGS-09 | Sistem harus dapat menghapus tugas                                                  |

### 2.4 Modul Kalender

| **FR ID** | **Deskripsi Functional Requirement**                                         |
| --------- | ---------------------------------------------------------------------------- |
| FR-KAL-01 | Sistem harus menampilkan kalender dengan tugas yang terjadwal                |
| FR-KAL-02 | Sistem harus menampilkan indikator tugas pada tanggal yang memiliki deadline |

---

## 3. Penurunan Functional Requirement ke Test Case

### 3.1 Test Case Modul Dashboard

| **TC ID** | **FR ID**  | **Skenario**                           | **Input**                    | **Expected Result**                                             |
| --------- | ---------- | -------------------------------------- | ---------------------------- | --------------------------------------------------------------- |
| TC-01     | FR-DASH-01 | Menampilkan statistik total tugas      | User login dengan akun valid | Menampilkan angka total tugas pada card statistik               |
| TC-02     | FR-DASH-02 | Menampilkan statistik tugas selesai    | User login dengan akun valid | Menampilkan angka tugas selesai pada card statistik             |
| TC-03     | FR-DASH-03 | Menampilkan statistik tugas dikerjakan | User login dengan akun valid | Menampilkan angka tugas dikerjakan pada card statistik          |
| TC-04     | FR-DASH-04 | Menampilkan statistik tugas mendesak   | User login dengan akun valid | Menampilkan angka tugas mendesak (deadline ≤ 3 hari)            |
| TC-05     | FR-DASH-05 | Menampilkan daftar tugas mendatang     | User login dengan akun valid | Menampilkan maksimal 5 tugas mendatang dengan deadline terdekat |

### 3.2 Test Case Modul Mata Kuliah

| **TC ID** | **FR ID** | **Skenario**                                | **Input**                                                         | **Expected Result**                                           |
| --------- | --------- | ------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| TC-06     | FR-MK-01  | Menampilkan daftar mata kuliah              | User login dan akses /matkul                                      | Menampilkan daftar mata kuliah milik user                     |
| TC-07     | FR-MK-02  | Menampilkan statistik tugas per mata kuliah | User memiliki mata kuliah dengan tugas                            | Menampilkan jumlah tugas total, selesai, dan aktif per matkul |
| TC-08     | FR-MK-03  | Tambah matkul dengan nama kosong            | Nama: "" <br> Dosen: "Dr. Test"                                   | Menampilkan pesan error "Nama mata kuliah wajib diisi"        |
| TC-09     | FR-MK-03  | Tambah matkul dengan nama 1 karakter        | Nama: "A" <br> Dosen: "Dr. Test"                                  | Menampilkan pesan error "Nama mata kuliah wajib diisi"        |
| TC-10     | FR-MK-04  | Tambah matkul dengan nama dosen kosong      | Nama: "Pemrograman Web" <br> Dosen: ""                            | Menampilkan pesan error "Nama dosen wajib diisi"              |
| TC-11     | FR-MK-04  | Tambah matkul dengan nama dosen 1 karakter  | Nama: "Pemrograman Web" <br> Dosen: "A"                           | Menampilkan pesan error "Nama dosen wajib diisi"              |
| TC-12     | FR-MK-05  | Tambah matkul dengan SKS default            | Nama: "Pemrograman Web" <br> Dosen: "Dr. Budi" <br> SKS: (kosong) | Mata kuliah tersimpan dengan SKS = 3                          |
| TC-13     | FR-MK-03  | Tambah matkul dengan data valid             | Nama: "Basis Data" <br> Dosen: "Dr. Ani" <br> SKS: 4              | Mata kuliah berhasil ditambahkan, redirect ke /matkul         |

### 3.3 Test Case Modul Tugas

| **TC ID** | **FR ID** | **Skenario**                                | **Input**                                                                                         | **Expected Result**                                          |
| --------- | --------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| TC-14     | FR-TGS-01 | Menampilkan daftar tugas                    | User login dan akses /tugas                                                                       | Menampilkan semua tugas milik user                           |
| TC-15     | FR-TGS-02 | Filter tugas dengan status aktif            | Klik filter "Aktif"                                                                               | Menampilkan hanya tugas dengan status Belum Mulai/Dikerjakan |
| TC-16     | FR-TGS-02 | Filter tugas dengan status selesai          | Klik filter "Selesai"                                                                             | Menampilkan hanya tugas dengan status Selesai                |
| TC-17     | FR-TGS-03 | Pencarian tugas dengan kata kunci valid     | Search: "UTS"                                                                                     | Menampilkan tugas yang judulnya mengandung "UTS"             |
| TC-18     | FR-TGS-03 | Pencarian tugas dengan kata kunci tidak ada | Search: "xyz123tidak ada"                                                                         | Menampilkan pesan "Tidak ada tugas ditemukan"                |
| TC-19     | FR-TGS-04 | Tambah tugas dengan judul kosong            | Judul: "" <br> Matkul: "Basis Data" <br> Deadline: "2026-01-10"                                   | Menampilkan pesan error "Judul tugas wajib diisi"            |
| TC-20     | FR-TGS-05 | Tambah tugas tanpa memilih mata kuliah      | Judul: "Tugas 1" <br> Matkul: (kosong) <br> Deadline: "2026-01-10"                                | Menampilkan pesan error "Mata kuliah wajib dipilih"          |
| TC-21     | FR-TGS-06 | Tambah tugas tanpa tenggat waktu            | Judul: "Tugas 1" <br> Matkul: "Basis Data" <br> Deadline: ""                                      | Menampilkan pesan error "Tenggat waktu wajib diisi"          |
| TC-22     | FR-TGS-04 | Tambah tugas dengan data valid              | Judul: "Tugas UTS" <br> Matkul: "Basis Data" <br> Deadline: "2026-01-15" <br> Prioritas: "Tinggi" | Tugas berhasil ditambahkan, redirect ke /tugas               |
| TC-23     | FR-TGS-07 | Melihat detail tugas                        | Klik tugas dari daftar                                                                            | Menampilkan halaman detail dengan informasi lengkap tugas    |
| TC-24     | FR-TGS-08 | Mengubah status tugas menjadi Dikerjakan    | Pada detail tugas, ubah status ke "Dikerjakan"                                                    | Status tugas berubah menjadi "Dikerjakan"                    |
| TC-25     | FR-TGS-08 | Mengubah status tugas menjadi Selesai       | Pada detail tugas, ubah status ke "Selesai"                                                       | Status tugas berubah menjadi "Selesai"                       |
| TC-26     | FR-TGS-09 | Menghapus tugas                             | Klik tombol hapus pada detail tugas                                                               | Tugas terhapus, redirect ke /tugas                           |

### 3.4 Test Case Modul Kalender

| **TC ID** | **FR ID** | **Skenario**                                      | **Input**                           | **Expected Result**                                              |
| --------- | --------- | ------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------- |
| TC-27     | FR-KAL-01 | Menampilkan kalender                              | User login dan akses /kalender      | Menampilkan tampilan kalender bulan ini                          |
| TC-28     | FR-KAL-02 | Menampilkan indikator tugas pada tanggal deadline | User memiliki tugas dengan deadline | Menampilkan indikator/marker pada tanggal yang memiliki deadline |

---

## 4. Hasil Pengujian

### 4.1 Hasil Pengujian Modul Dashboard

| **TC ID** | **Expected Result**                                    | **Actual Result**        | **Status** | **Keterangan** | **Screenshot**                                   |
| --------- | ------------------------------------------------------ | ------------------------ | ---------- | -------------- | ------------------------------------------------ |
| TC-01     | Menampilkan angka total tugas pada card statistik      | *(diisi saat pengujian)* | -          | -              | Screenshot dashboard bagian statistik total      |
| TC-02     | Menampilkan angka tugas selesai pada card statistik    | *(diisi saat pengujian)* | -          | -              | Screenshot dashboard bagian statistik selesai    |
| TC-03     | Menampilkan angka tugas dikerjakan pada card statistik | *(diisi saat pengujian)* | -          | -              | Screenshot dashboard bagian statistik dikerjakan |
| TC-04     | Menampilkan angka tugas mendesak (deadline ≤ 3 hari)   | *(diisi saat pengujian)* | -          | -              | Screenshot dashboard bagian statistik mendesak   |
| TC-05     | Menampilkan maksimal 5 tugas mendatang                 | *(diisi saat pengujian)* | -          | -              | Screenshot dashboard bagian tugas mendatang      |

### 4.2 Hasil Pengujian Modul Mata Kuliah

| **TC ID** | **Expected Result**                                    | **Actual Result**        | **Status** | **Keterangan** | **Screenshot**                                   |
| --------- | ------------------------------------------------------ | ------------------------ | ---------- | -------------- | ------------------------------------------------ |
| TC-06     | Menampilkan daftar mata kuliah milik user              | *(diisi saat pengujian)* | -          | -              | Screenshot halaman daftar mata kuliah            |
| TC-07     | Menampilkan statistik tugas per matkul                 | *(diisi saat pengujian)* | -          | -              | Screenshot card matkul dengan statistik tugas    |
| TC-08     | Menampilkan pesan error "Nama mata kuliah wajib diisi" | *(diisi saat pengujian)* | -          | -              | Screenshot form tambah matkul dengan error nama  |
| TC-09     | Menampilkan pesan error "Nama mata kuliah wajib diisi" | *(diisi saat pengujian)* | -          | -              | Screenshot form tambah matkul dengan error nama  |
| TC-10     | Menampilkan pesan error "Nama dosen wajib diisi"       | *(diisi saat pengujian)* | -          | -              | Screenshot form tambah matkul dengan error dosen |
| TC-11     | Menampilkan pesan error "Nama dosen wajib diisi"       | *(diisi saat pengujian)* | -          | -              | Screenshot form tambah matkul dengan error dosen |
| TC-12     | Mata kuliah tersimpan dengan SKS = 3                   | *(diisi saat pengujian)* | -          | -              | Screenshot daftar matkul dengan SKS default      |
| TC-13     | Mata kuliah berhasil ditambahkan, redirect ke /matkul  | *(diisi saat pengujian)* | -          | -              | Screenshot daftar matkul setelah tambah berhasil |

### 4.3 Hasil Pengujian Modul Tugas

| **TC ID** | **Expected Result**                                 | **Actual Result**        | **Status** | **Keterangan** | **Screenshot**                                     |
| --------- | --------------------------------------------------- | ------------------------ | ---------- | -------------- | -------------------------------------------------- |
| TC-14     | Menampilkan semua tugas milik user                  | *(diisi saat pengujian)* | -          | -              | Screenshot halaman daftar tugas                    |
| TC-15     | Menampilkan hanya tugas aktif                       | *(diisi saat pengujian)* | -          | -              | Screenshot daftar tugas dengan filter aktif        |
| TC-16     | Menampilkan hanya tugas selesai                     | *(diisi saat pengujian)* | -          | -              | Screenshot daftar tugas dengan filter selesai      |
| TC-17     | Menampilkan tugas yang judulnya mengandung "UTS"    | *(diisi saat pengujian)* | -          | -              | Screenshot hasil pencarian tugas                   |
| TC-18     | Menampilkan pesan "Tidak ada tugas ditemukan"       | *(diisi saat pengujian)* | -          | -              | Screenshot hasil pencarian kosong                  |
| TC-19     | Menampilkan pesan error "Judul tugas wajib diisi"   | *(diisi saat pengujian)* | -          | -              | Screenshot form tambah tugas dengan error judul    |
| TC-20     | Menampilkan pesan error "Mata kuliah wajib dipilih" | *(diisi saat pengujian)* | -          | -              | Screenshot form tambah tugas dengan error matkul   |
| TC-21     | Menampilkan pesan error "Tenggat waktu wajib diisi" | *(diisi saat pengujian)* | -          | -              | Screenshot form tambah tugas dengan error deadline |
| TC-22     | Tugas berhasil ditambahkan, redirect ke /tugas      | *(diisi saat pengujian)* | -          | -              | Screenshot daftar tugas setelah tambah berhasil    |
| TC-23     | Menampilkan halaman detail tugas                    | *(diisi saat pengujian)* | -          | -              | Screenshot halaman detail tugas                    |
| TC-24     | Status tugas berubah menjadi "Dikerjakan"           | *(diisi saat pengujian)* | -          | -              | Screenshot detail tugas dengan status dikerjakan   |
| TC-25     | Status tugas berubah menjadi "Selesai"              | *(diisi saat pengujian)* | -          | -              | Screenshot detail tugas dengan status selesai      |
| TC-26     | Tugas terhapus, redirect ke /tugas                  | *(diisi saat pengujian)* | -          | -              | Screenshot daftar tugas setelah hapus              |

### 4.4 Hasil Pengujian Modul Kalender

| **TC ID** | **Expected Result**                         | **Actual Result**        | **Status** | **Keterangan** | **Screenshot**                             |
| --------- | ------------------------------------------- | ------------------------ | ---------- | -------------- | ------------------------------------------ |
| TC-27     | Menampilkan tampilan kalender bulan ini     | *(diisi saat pengujian)* | -          | -              | Screenshot halaman kalender                |
| TC-28     | Menampilkan indikator pada tanggal deadline | *(diisi saat pengujian)* | -          | -              | Screenshot kalender dengan indikator tugas |

---

## 5. Ringkasan Pengujian

| **Kategori**        | **Jumlah**                       |
| ------------------- | -------------------------------- |
| **Total Test Case** | 28                               |
| **Jumlah PASSED**   | *(diisi saat pengujian selesai)* |
| **Jumlah FAILED**   | *(diisi saat pengujian selesai)* |
| **Success Rate**    | *(diisi saat pengujian selesai)* |

### Rincian per Modul:

| **Modul**   | **Total TC** | **PASSED** | **FAILED** |
| ----------- | ------------ | ---------- | ---------- |
| Dashboard   | 5            | -          | -          |
| Mata Kuliah | 8            | -          | -          |
| Tugas       | 13           | -          | -          |
| Kalender    | 2            | -          | -          |

---

## 6. Kesimpulan

*(Bagian ini akan diisi setelah pengujian selesai dilakukan)*

Berdasarkan hasil pengujian Black Box Testing yang dilakukan terhadap aplikasi SIMTUG (Sistem Informasi Manajemen Tugas) pada tanggal 5 Januari 2026, dapat disimpulkan bahwa:

1. **Cakupan Pengujian**: Pengujian mencakup 28 test case yang tersebar pada 4 modul utama yaitu Dashboard, Mata Kuliah, Tugas, dan Kalender.

2. **Teknik Pengujian**: Pengujian menggunakan kombinasi teknik:
   - **Equivalence Partitioning**: Membagi input ke dalam kelas-kelas equivalen (valid/invalid)
   - **Boundary Value Analysis**: Menguji nilai batas seperti nama minimal 2 karakter
   - **Negative Testing**: Menguji skenario dengan input tidak valid atau kosong

3. **Hasil Pengujian**: *(akan diisi setelah pengujian selesai)*
   - Total Test Case: 28
   - Passed: (jumlah)
   - Failed: (jumlah)
   - Success Rate: (persentase)%

4. **Rekomendasi**: *(akan diisi berdasarkan hasil pengujian)*
   - Bila terdapat test case yang FAILED, perlu dilakukan perbaikan pada modul terkait
   - Bila semua test case PASSED, aplikasi siap untuk tahap selanjutnya (deployment/produksi)

---

**Dokumen ini dibuat sebagai bukti pengujian aplikasi SIMTUG menggunakan metode Black Box Testing.**

*Penguji: Sulfikar*  
*Tanggal: 5 Januari 2026*
