import { supabase } from "../config/supabaseClient.js";

export const AccountModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("accounts")
      .select(`*, games (name, image_url), sellers (name, whatsapp_number)`)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("accounts")
      .select(`*, games (name), sellers (name, whatsapp_number)`)
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  },

  // Update logika Create
  async createAccount(accountData, sellerData, existingSellerId = null) {
    let sellerId = existingSellerId;

    // Jika TIDAK ada ID (Guest), buat seller baru di database
    if (!sellerId) {
        const { data: seller, error: sellerError } = await supabase
        .from("sellers")
        .insert([sellerData])
        .select()
        .single();
        
        if (sellerError) throw sellerError;
        sellerId = seller.id;
    }

    // Simpan akun dengan ID Penjual yang benar (Entah baru atau yg login)
    const payload = { ...accountData, seller_id: sellerId };
    
    const { data: account, error: accountError } = await supabase
      .from("accounts")
      .insert([payload])
      .select()
      .single();

    if (accountError) throw accountError;
    return account;
  },

  async update(id, accountData) {
    const { data, error } = await supabase
      .from("accounts").update(accountData).eq("id", id).select().single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase.from("accounts").delete().eq("id", id);
    if (error) throw error;
    return true;
  }
};