import { accounts } from "../data/accounts.js";
import bcrypt from "bcrypt";

// Mengambil seluruh akun dengan method get
export const getAccounts = (req, res) => {
  res.status(200).json({
    status: "success",

    // Menggunakan map dan destructuring untuk memisahkan password dari data akun
    data: accounts.map(({ password, ...account }) => account),
  });
};

// menambil akun berdasarkan id dengan method get
export const getAccountById = (req, res) => {
  // Mengubah parameter ID dari URL menjadi tipe number
  const id = Number(req.params.id);

  // Mencari akun yang memiliki ID sesuai dengan permintaan
  const account = accounts.find((item) => item.id === id);

  if (!account) {
    // Mengembalikan respons 404 jika akun tidak ditemukan
    return res.status(404).json({
      status: "error",
      message: "Akun tidak ditemukan",
    });
  }
  // Memisahkan password agar tidak ikut dikirim dalam respons
  const { password, ...accountData } = account;

  res.status(200).json({
    status: "success",
    data: accountData,
  });
};

// menambahkan akun dengan method post
// Mengamankan password sebelum disimpan
// Menambahkan akun baru dengan method post
// POST: Menambahkan akun baru
export const createAccount = async (req, res) => {
    try {
        // Mengambil informasi akun dari request body
        const { nama, email, password, role } = req.body;

        // Memastikan seluruh field wajib sudah diisi
        if (!nama || !email || !password) {
            return res.status(400).json({
                status: "error",
                message: "Nama, email, dan password wajib diisi"
            });
        }

        // Memastikan email berupa string
        if (typeof email !== "string") {
            return res.status(400).json({
                status: "error",
                message: "Format email tidak valid"
            });
        }

        // Memeriksa apakah email sudah digunakan
        const normalizedEmail = email.trim().toLowerCase();

        const emailExists = accounts.find(
            (account) => account.email === normalizedEmail
        );

        if (emailExists) {
            return res.status(409).json({
                status: "error",
                message: "Email sudah digunakan"
            });
        }

        // Mengamankan password menggunakan bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        // Membuat objek akun baru
        const newAccount = {
            id: accounts.length > 0
                ? Math.max(...accounts.map((account) => account.id)) + 1
                : 1,
            nama,
            email: normalizedEmail,
            password: hashedPassword,
            role: role || "user"
        };

        // Menambahkan akun baru ke dalam array
        accounts.push(newAccount);

        // Memisahkan password agar tidak dikirim dalam respons
        const { password: hiddenPassword, ...accountData } = newAccount;

        return res.status(201).json({
            status: "success",
            message: "Akun berhasil dibuat",
            data: accountData
        });

    } catch (error) {
        // Menangani kesalahan yang terjadi selama proses pembuatan akun
        return res.status(500).json({
            status: "error",
            message: "Maaf, terjadi kesalahan pada server"
        });
    }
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
                    message: "Maaf, email sudah digunakan"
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
            message: "Maaf, terjadi kesalahan server"
        });
    }
};

// DELETE: Menghapus akun
export const deleteAccount = (req, res) => {
    const id = Number(req.params.id);

    const index = accounts.findIndex((item) => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Maaf, akun tidak ditemukan"
        });
    }

    accounts.splice(index, 1);

    return res.status(200).json({
        message: "Akun berhasil dihapus"
    });
};
