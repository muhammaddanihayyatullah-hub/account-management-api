import bcrypt from "bcrypt";
import { accounts } from "../data/accounts.js";

// POST: Login pengguna
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email dan password wajib diisi"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const account = accounts.find(
            (item) => item.email.toLowerCase() === normalizedEmail
        );

        if (!account) {
            return res.status(401).json({
                message: "Email atau password salah"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, account.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Email atau password salah"
            });
        }

        return res.status(200).json({
            message: "Login berhasil",
            data: {
                id: account.id,
                nama: account.nama,
                email: account.email
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "Terjadi kesalahan server"
        });
    }
};

// POST: Logout pengguna
export const logout = (req, res) => {
    return res.status(200).json({
        message: "Logout berhasil"
    });
};

