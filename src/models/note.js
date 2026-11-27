import mongoose from "mongoose";
const noteSchema = new mongoose.Schema({
    title:{
        type:String, 
        required:true,
    },
    description:{
        type:String, 
        required:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId, 
        ref:"user",
        requried:true
    }
},{timestamps:true}, //createdAt,updatedAt
);
const Note = mongoose.model("mynote", noteSchema);// model-> collection_name, schema designed by you
export default Note;