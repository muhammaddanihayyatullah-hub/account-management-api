import app from "./app.js";

// PORT yang digunakan
const PORT = 4000;

// Menjalankan server dan menampilkan alamat ketika berhasil aktif
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);    
});
