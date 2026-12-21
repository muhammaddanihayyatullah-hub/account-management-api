import express from "express";
import {
    register,
    login,
    logout,
    updateAccount,
    deleteAccount
} from "../controllers/authController.js";

const router = express.Router();

// Rute Autentikasi
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Rute Manajemen Akun (PUT & DELETE berdasarkan ID)
router.put("/:id", updateAccount);
router.delete("/:id", deleteAccount);

export default router;
