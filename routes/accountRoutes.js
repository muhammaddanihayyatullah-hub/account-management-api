import express from "express";

import {
  getAccounts,
  getAccountById,
  createAccount,
} from "../controllers/accountController.js";

// Membuat router khusus untuk pengelolaan akun
const router = express.Router();

// Mengambil seluruh akun dengan method get
router.get("/", getAccounts);
// mengambil akun berdasarkan id dengan method get
router.get("/:id", getAccountById);
// menambahkan akun baru dengan method post
router.post("/", createAccount);

export default router;
