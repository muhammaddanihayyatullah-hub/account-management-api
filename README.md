# Account Management API

Project ini merupakan tugas kelompok pemrograman backend yang dibuat menggunakan Node.js dan Express.js.

Pada project ini, kami mencoba membuat sebuah API sederhana yang digunakan untuk mengelola data akun pengguna. Mulai dari menampilkan akun, menambahkan akun, mengubah data akun, sampai menghapus akun.

Selain itu, kami juga menggunakan bcrypt untuk mengamankan password pengguna.

## Teknologi yang digunakan

- Node.js
- Express.js
- Bcrypt
- Nodemon
- Postman
- Git dan GitHub

## Struktur Folder

```text
account-management-api/
├── controllers/
│   ├── accountController.js
│   └── authController.js
├── data/
│   └── accounts.js
├── routes/
│   ├── accountRoutes.js
│   └── authRoutes.js
├── app.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Cara menjalankan project

Sebelum menjalankan project, pastikan Node.js sudah terinstal di komputer.

1. Buka terminal dan masuk ke folder project.
2. Install seluruh dependency yang dibutuhkan menggunakan perintah:

```bash
npm install
```

3. Setelah selesai, jalankan server menggunakan:

```bash
npm run dev
```

4. Jika berhasil, server akan berjalan pada:

```text
http://localhost:4000
```

Untuk melakukan pengujian API, kita bisa menggunakan Postman.

## API yang tersedia

### Account

| Method | Endpoint | Kegunaan |
|---|---|---|
| GET | /api/accounts | Mengambil seluruh akun |
| GET | /api/accounts/:id | Mengambil akun berdasarkan ID |
| POST | /api/accounts | Menambahkan akun baru |
| PUT | /api/accounts/:id | Mengubah data akun |
| DELETE | /api/accounts/:id | Menghapus akun |

### Authentication

| Method | Endpoint | Kegunaan |
|---|---|---|
| POST | /api/auth/login | Melakukan login |
| POST | /api/auth/logout | Melakukan logout |

## Contoh penggunaan

### 1. Menambahkan akun

Gunakan method POST dengan endpoint:

`/api/accounts`

Kemudian masukkan data berikut pada Body dengan format JSON:

```json
{
    "nama": "Dani",
    "email": "dani@gmail.com",
    "password": "password123",
    "role": "user"
}
```

Jika berhasil, akun akan ditambahkan ke dalam data.

### 2. Login

Gunakan method POST dengan endpoint:

`/api/auth/login`

Masukkan email dan password yang sudah didaftarkan sebelumnya.

```json
{
    "email": "dani@gmail.com",
    "password": "password123"
}
```

## Catatan

- Data akun masih disimpan menggunakan array of objects, jadi belum menggunakan database.
- Password pengguna akan di-hash menggunakan bcrypt sebelum disimpan.
- Password tidak ditampilkan ketika mengambil data akun.
- Data akun akan kembali seperti semula ketika server dijalankan ulang karena belum menggunakan database.