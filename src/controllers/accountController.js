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

  async create(req, res) {
    try {
      const { title, description, price, image_url, game_id, seller_name, seller_wa, seller_id } = req.body;

      const accountData = { title, description, price, image_url, game_id };
      const sellerData = { name: seller_name, whatsapp_number: seller_wa, role: 'user' }; 
      
      const newAccount = await AccountModel.createAccount(accountData, sellerData, seller_id);
      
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