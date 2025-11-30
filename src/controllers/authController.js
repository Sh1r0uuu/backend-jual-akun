import { supabase } from "../config/supabaseClient.js";

export const AuthController = {
  async login(req, res) {
    const { username, password } = req.body;
    try {
      const { data, error } = await supabase
        .from("sellers")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .single();

      if (error || !data) {
        return res.status(401).json({ message: "Username atau Password salah!" });
      }

      res.json(data); 
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async register(req, res) {
    const { name, username, password, whatsapp_number } = req.body;
    try {
      const { data: existing } = await supabase.from("sellers").select("id").eq("username", username).single();
      if (existing) {
        return res.status(400).json({ message: "Username sudah dipakai!" });
      }

      const { data, error } = await supabase
        .from("sellers")
        .insert([{ name, username, password, whatsapp_number: whatsapp_number || '-', role: 'user', bio: 'Member baru nih!' }])
        .select().single();

      if (error) throw error;
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async updateProfile(req, res) {
    const { id } = req.params;
    const { name, whatsapp_number, bio } = req.body;
    try {
      const { data, error } = await supabase
        .from("sellers")
        .update({ name, whatsapp_number, bio })
        .eq("id", id)
        .select().single();

      if (error) throw error;
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};