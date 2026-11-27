import express from "express";
import { showNotes, addNote,editNoteForm, editNote, removeNote }
  from "../controllers/noteViewController.js";

const router = express.Router();

router.get("/", showNotes);
router.post("/", addNote);
router.get("/:id/edit", editNoteForm);
router.post("/:id/update", editNote);
router.post("/:id/delete", removeNote);

export default router;