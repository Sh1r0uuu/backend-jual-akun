import { supabase } from "../config/supabaseClient.js";

export const GameController = {
  async getAll(req, res) {
    try {
      const { data, error } = await supabase.from("games").select("*");
      if (error) throw error;
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};