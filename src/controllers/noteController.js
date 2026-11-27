import Note from "../models/note.js";
export const getAllNotes = async(req,res)=>{
    try {
        const data = await Note.find();
        res.status(200).json(data);
    } catch (error) {
        console.error("Error in getAllNotes Controller: ", error.message);
        res.status(500).json({message:"Internal server errror"});
        
    }
    // res.send("yes!.. you are able to get the all the notes");
}

export const createNote = async(req,res)=>{
    try {
        const {title,description} = req.body;
        const createdNote = new Note({title,description});
        const savedData = await createdNote.save();
        res.status(201).json(savedData);
    } catch (error) {
         console.error("Error in createNote Controller: ", error.message);
        res.status(500).json({message:"Internal server errror"});
    }
    // res.send("yes!.. you are able to create or store the data inside the database");
} 
export const updateNote = async(req,res)=>{
    try {
        const {title,description} = req.body;
        const updatedData = await Note.findByIdAndUpdate(req.params.id,{title,description});
        if(!updatedData) return res.status(404).json({message:"Note doesn't exist"});
        res.status(200).json(updatedData);
    } catch (error) {
        console.error("Error in updateNote Controller: ", error.message);
        res.status(500).json({message:"Internal server errror"});
    }
    // res.send("yes!... you are able to update the data inside the existing data in the database");
}
export const deleteNote = async(req,res)=>{
    try {
        const deletedData = await Note.findByIdAndDelete(req.params.id);
        if(!deletedData) return res.status(404).json({message:"Note doesn't exist"});
        res.status(200).json(deletedData);
    } catch (error) {
        console.error("Error in updateNote Controller: ", error.message);
        res.status(500).json({message:"Internal server errror"});
    }
    // res.send("yes!... you are able to delete the particular data from the database");
}