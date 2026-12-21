import bcrypt from "bcrypt";
import { accounts } from "../data/accounts.js";

// POST: Registrasi akun baru
export const register = async (req, res) => {
    try {
        const { nama, email, password } = req.body;

        if (!nama || !email || !password) {
            return res.status(400).json({
                message: "Nama, email, dan password wajib diisi"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const emailExists = accounts.some(
            (item) => item.email.toLowerCase() === normalizedEmail
        );

        if (emailExists) {
            return res.status(409).json({
                message: "Email sudah terdaftar"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAccount = {
            id: accounts.length > 0 ? accounts[accounts.length - 1].id + 1 : 1,
            nama: nama.trim(),
            email: normalizedEmail,
            password: hashedPassword
        };

        accounts.push(newAccount);

        return res.status(201).json({
            message: "Register berhasil",
            data: {
                id: newAccount.id,
                nama: newAccount.nama,
                email: newAccount.email
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "Terjadi kesalahan server"
        });
    }
};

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

// PUT: Memperbarui akun
export const updateAccount = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const account = accounts.find((item) => item.id === id);

        if (!account) {
            return res.status(404).json({
                message: "Akun tidak ditemukan"
            });
        }

        const { nama, email, password } = req.body;

        if (nama !== undefined) {
            account.nama = nama.trim();
        }

        if (email !== undefined) {
            const normalizedEmail = email.trim().toLowerCase();

            const emailExists = accounts.some(
                (item) => item.email.toLowerCase() === normalizedEmail && item.id !== id
            );

            if (emailExists) {
                return res.status(409).json({
                    message: "Email sudah digunakan"
                });
            }

            account.email = normalizedEmail;
        }

        if (password !== undefined) {
            account.password = await bcrypt.hash(password, 10);
        }

        return res.status(200).json({
            message: "Akun berhasil diperbarui",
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

// DELETE: Menghapus akun
export const deleteAccount = (req, res) => {
    const id = Number(req.params.id);

    const index = accounts.findIndex((item) => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Akun tidak ditemukan"
        });
    }

    accounts.splice(index, 1);

    return res.status(200).json({
        message: "Akun berhasil dihapus"
    });
};
