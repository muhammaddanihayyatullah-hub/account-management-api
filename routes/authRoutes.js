import express from "express";

import { register, login, logout } from "../controllers/authController.js";

const router = express.Router();

// Registrasi akun
router.post("/register", register);

// Login pengguna
router.post("/login", login);

// Logout pengguna
router.post("/logout", logout);

export default router;
