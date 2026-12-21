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
// POST: Menambahkan akun baru
export const createAccount = async (req, res) => {

    // Mengambil informasi akun dari request body
    const { nama, email, password, role } = req.body;

    // Memastikan seluruh field wajib sudah diisi
    if (!nama || !email || !password) {
        return res.status(400).json({
            status: "error",
            message: "Nama, email, dan password wajib diisi"
        });
    }

    // Memeriksa apakah email sudah digunakan
    const emailExists = accounts.find(
        (account) => account.email === email.trim().toLowerCase()
    );

    if (emailExists) {
        return res.status(409).json({
            status: "error",
            message: "Email sudah digunakan"
        });
    }

    // Mengamankan password sebelum disimpan menggunakan bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    // Membuat objek akun baru
    const newAccount = {
        id: accounts.length > 0
            ? Math.max(...accounts.map((account) => account.id)) + 1
            : 1,
        nama,
        email: email.trim().toLowerCase(),
        password: hashedPassword,
        role: role || "user"
    };

    // Menambahkan akun baru ke dalam array
    accounts.push(newAccount);

    // Memisahkan password agar tidak dikirim dalam respons
    const { password: hiddenPassword, ...accountData } = newAccount;

    res.status(201).json({
        status: "success",
        message: "Akun berhasil dibuat",
        data: accountData
    });
};
