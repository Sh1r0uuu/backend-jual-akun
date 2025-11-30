import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import accountRoutes from "./routes/accountRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
import authRoutes from "./routes/authRoutes.js"; // <-- Import Auth

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/accounts", accountRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/auth", authRoutes); // <-- Pasang Auth

app.listen(port, () => {
  console.log(`Server jual akun berjalan di port ${port}`);
});