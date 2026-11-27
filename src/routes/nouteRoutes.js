import express from "express";
import { createNote, deleteNote, getAllNotes, updateNote } from "../controllers/noteController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const route = express.Router();
route.get("/",getAllNotes)
route.post("/", authMiddleware ,createNote)
route.put("/:id",authMiddleware, updateNote)
route.delete("/:id",authMiddleware,deleteNote)
export default route;