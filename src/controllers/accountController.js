import { AccountModel } from "../models/accountModel.js";

export const AccountController = {
  async getAll(req, res) {
    try {
      const accounts = await AccountModel.getAll();
      res.json(accounts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const account = await AccountModel.getById(req.params.id);
      res.json(account);
    } catch (err) {
      res.status(404).json({ error: "Akun tidak ditemukan" });
    }
  },

  // Fungsi Create yang sudah di-update
  async create(req, res) {
    try {
      const { 
        title, description, price, image_url, game_id, // Data Akun
        seller_name, seller_wa, seller_id // Data Penjual (seller_id dari login)
      } = req.body;

      const accountData = { title, description, price, image_url, game_id };
      
      // Kirim seller_id juga ke model
      const newAccount = await AccountModel.createAccount(
        accountData, 
        { name: seller_name, whatsapp_number: seller_wa },
        seller_id // Parameter baru
      );
      
      res.status(201).json(newAccount);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { title, description, price, image_url, game_id, is_sold } = req.body;
      const payload = { title, description, price, image_url, game_id, is_sold };
      const updatedAccount = await AccountModel.update(id, payload);
      res.json(updatedAccount);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      const { id } = req.params;
      await AccountModel.delete(id);
      res.json({ message: "Akun berhasil dihapus" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};