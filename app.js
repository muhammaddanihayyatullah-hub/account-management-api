import express   from "express";
import accountRoutes from "./routes/accountRoutes.js";

// Membuat instance aplikasi Express
const app =  express();

// Middleware untuk membaca request berbentuk JSON
app.use(express.json());

// digunakan untuk membaca route
// Menghubungkan seluruh endpoint akun dengan prefix /api/accounts
app.use("/api/accounts", accountRoutes);
// Route utama untuk memeriksa apakah API berjalan
app.get("/", (req, res) => {
    res.json({
        status: "berhasil",
        message: "Account Management API sedang berjalan!"
    });
});

export default app;