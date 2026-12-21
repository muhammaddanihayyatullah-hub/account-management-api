import express from "express";

import {
  getAccounts,
  getAccountById,
  createAccount,
} from "../controllers/accountController.js";

import { updateAccount, deleteAccount } from "../controllers/authController.js";

const router = express.Router();

// Mengambil seluruh akun
router.get("/", getAccounts);

// Mengambil akun berdasarkan ID
router.get("/:id", getAccountById);

// Membuat akun baru
router.post("/", createAccount);

// Memperbarui akun berdasarkan ID
router.put("/:id", updateAccount);

// Menghapus akun berdasarkan ID
router.delete("/:id", deleteAccount);

export default router;
