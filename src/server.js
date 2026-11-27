import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import connectDb from "./config/db.js";
import noteRoutes from "./routes/noteViewRoutes.js";
import viewRoutes from "./routes/noteViewRoutes.js";      // NEW

dotenv.config();
connectDb();

const __filename = fileURLToPath(import.meta.url);    // NEW
const __dirname = path.dirname(__filename);           // NEW

const app = express();
const PORT = process.env.PORT;

app.set("view engine", "ejs");                        // NEW
app.set("views", path.join(__dirname, "views"));      // NEW

app.use(express.json());                              // for the API
app.use(express.urlencoded({ extended: true }));      // NEW: for HTML forms

app.use("/api/notes", noteRoutes);                    // API (JSON)
app.use("/notes", viewRoutes); 
                      // MVC pages (HTML)
app.get("/", (req, res) => res.redirect("/notes"));

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});