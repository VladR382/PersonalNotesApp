Tentu, berikut adalah berkas spesifikasi proyek yang telah dirapikan dan distrukturkan agar lebih sistematis dan mudah dibaca.

-----

## Spesifikasi Proyek: Single Page Application (SPA) Catatan dengan React

Berikut adalah kriteria yang harus dipenuhi untuk membangun Single Page Application (SPA) menggunakan React.

## Kriteria Utama

Kriteria berikut wajib dipenuhi.

### 1\. Struktur Halaman (Minimal 2 Halaman)

Aplikasi harus memiliki minimal dua halaman yang berbeda:

  * **Halaman 1:** Menampilkan daftar catatan.
  * **Halaman 2:** Menampilkan detail catatan atau catatan secara tunggal.

### 2\. Halaman Daftar Catatan

  * Menampilkan daftar catatan dari data awal (initial data) yang disediakan.
  * Data yang wajib ditampilkan untuk setiap catatan adalah:
      * Judul catatan (title)
      * Waktu pembuatan (createdAt)
      * Isi catatan (body)
  * Menerapkan **conditional rendering**: Jika tidak terdapat data catatan, UI harus menampilkan pesan yang mengindikasikan data kosong (contoh: “Tidak ada catatan”).

### 3\. Halaman Detail Catatan

  * Menampilkan satu catatan (tunggal) yang dipilih pengguna (baik dari daftar aktif maupun arsip).
  * Wajib menggunakan **id catatan** sebagai **path parameter** dalam URL untuk menampilkan halaman detail (contoh: `/notes/note-1`).
  * Catatan yang tampil harus sesuai dengan `id` yang terdapat pada path parameter.
  * Halaman Detail Catatan harus dapat diakses secara langsung menggunakan URL (deep linking).

### 4\. Fitur Menambahkan Catatan Baru

Aplikasi harus mampu menambahkan catatan baru dengan ketentuan:

  * Memanfaatkan **controlled component** dalam membuat form input `title` dan `body` (jika tidak menggunakan `contentEditable`).

  * Data catatan cukup disimpan pada memori saja (data akan hilang jika browser di-refresh).

  * Data catatan yang disimpan harus berupa objek JavaScript dengan struktur berikut:

    ```javascript
    {
      id: string,
      title: string,
      body: string,
      archived: boolean, 
      createdAt: string,
    }
    ```

  * Contoh data riil:

    ```javascript
    {
      id: 'notes-1',
      title: "Babel",
      body: "Babel merupakan tools open-source yang digunakan untuk mengubah sintaks ECMAScript 2015+...",
      archived: false,
      createdAt: '2022-04-14T04:27:34.572Z'
    }
    ```

> **Catatan Tambahan:**
>
>   * Properti `id` pada tiap catatan harus unik. Tips: Manfaatkan nilai timestamp (contoh: `+new Date()`).
>   * Fungsi tambah catatan bisa ditampilkan pada halaman terpisah (contoh: pada URL `/notes/new`).

### 5\. Fitur Menghapus Catatan

  * Aplikasi harus menyediakan tombol hapus untuk menghapus data catatan yang disimpan.
  * Tombol hapus boleh diletakkan di mana saja (misalnya, di halaman detail atau di setiap item pada daftar catatan), selama pengguna dapat mengaksesnya dengan baik.

-----

## Kriteria Opsional

Memenuhi kriteria berikut akan memberikan nilai tambah pada aplikasi.

### 1\. Fitur Arsip Catatan

  * Catatan terarsip adalah catatan yang memiliki properti `archived` bernilai `true`.
  * Menyediakan halaman baru untuk menampilkan daftar catatan yang terarsip.
  * Data yang ditampilkan pada daftar arsip:
      * Judul catatan (title)
      * Waktu pembuatan (createdAt)
      * Isi catatan (body)
  * **Conditional rendering**: Jika tidak ada data arsip, tampilkan pesan (contoh: “Arsip kosong”).
  * **Fungsi Arsip/Batal Arsip**:
      * Aplikasi harus menyediakan tombol "Arsip" dan "Batal Arsip" (unarchive).
      * Tombol ini berfungsi untuk memindahkan catatan (mengubah status `archived`).

### 2\. Fitur Pencarian Catatan

  * Aplikasi memiliki fitur pencarian catatan berdasarkan kata kunci pada **judul**.
  * **Logika Pencarian**:
      * Jika kolom pencarian tidak kosong, aplikasi hanya menampilkan daftar catatan yang judulnya mengandung kata kunci tersebut.
      * Jika kolom pencariannya kosong, aplikasi menampilkan seluruh catatan.
  * Memanfaatkan **search parameter** pada URL (contoh: `?search=keyword`) agar pencarian bersifat *shareable*.
  * Memanfaatkan **controlled component** untuk membangun input pencarian.

### 3\. Halaman 404 (Not Found)

  * Aplikasi menyediakan halaman khusus (404 Page) bila pengguna mengakses URL aplikasi dengan alamat yang tidak diketahui/diharapkan.

-----

## 💡 Tips & Trik Implementasi

### 1\. Menggunakan `contentEditable` untuk Rich Text

Untuk mendukung format *rich text* (seperti bold, italic, atau baris baru), disarankan menyimpan isi catatan (body) dalam format HTML, bukan *plain text*.

  * **Implementasi**: Alih-alih menggunakan `<textarea>`, gunakan elemen blok (seperti `<div>`) dengan atribut `contentEditable`.
  * **Contoh UI**:
    ```html
    <div
      className="add-new-page__input__body"
      data-placeholder="Sebenarnya saya adalah ...."
      contentEditable
      onInput={this.onInputHandler}
    />
    ```
  * **Sinkronisasi State**: Gunakan `event.target.innerHTML` untuk mendapatkan nilai HTML dari input tersebut.
    ```javascript
    // Event handler
    onInputHandler(event) {
      this.setState(() => {
        return {
          body: event.target.innerHTML, // Ingat! innerHTML, bukan value.
        }
      });
    }
    ```
  * **Merender HTML**: Untuk merender string HTML tersebut dengan aman di React, gunakan *package* seperti `html-react-parser`.
    ```javascript
    import parser from 'html-react-parser';

    function SomeComponent({ body }) {
      return (
        <div>
          {parser(body)}
        </div>
      )
    }
    ```

### 2\. Struktur Folder yang Direkomendasikan

Agar *source code* mudah dikelola, kelompokkan berkas JavaScript berdasarkan peran dan fungsinya.

  * **Contoh Struktur Direktori**:
    ```plaintext
    - public/       // Menampung berkas statis
    - src/          // Menampung seluruh berkas source code
      - components/ // Folder berisi React Component (reusable)
      - pages/      // Folder berisi React Component yang berperan sebagai halaman
      - styles/     // Folder berisi berkas CSS
      - utils/      // Folder berisi fungsi helper (reusable antar komponen)
      - index.js    // Berkas JavaScript utama
      - App.js      // Berkas komponen aplikasi utama
    ```