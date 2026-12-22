import express from "express";

import { login, logout } from "../controllers/authController.js";

const router = express.Router();

// Login pengguna
router.post("/login", login);

// Logout pengguna
router.post("/logout", logout);

export default router;
