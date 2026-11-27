import Note from "../models/note.js";

export const showNotes= async (_,res)=>{
    try {
        const notes = await Note.find().sort({createdAt:-1});
        console.log(notes);
        res.render("notes/index",{notes});
    } catch (error) {
        console.log("Error in showNotes controller", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}
export const addNote = async(req,res)=>{
    try {
        const {title,description} = req.body;
        await Note.create({title,description});
        res.redirect("/notes");

    } catch (error) {
        console.log("Error in addNotes controller", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}
export const editNoteForm = async(req,res)=>{
    try {
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({message:"note doesn't exist"});
        res.render("notes/edit",{note});
    } catch (error) {
         console.log("Error in editNotesForm controller", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}
export const editNote= async(req,res)=>{
    try {
        const {title,description} = req.body;
        await Note.findByIdAndUpdate(req.params.id,{title,description});
        res.redirect("/notes"); 
    } catch (error) {
        console.log("Error in editNotes controller", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}
export const removeNote = async(req,res)=>{
    try {
        await Note.findByIdAndDelete(req.params.id);
        res.redirect("/notes");
    } catch (error) {
        console.log("Error in removeNote controller", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}
