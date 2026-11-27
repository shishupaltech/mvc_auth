import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import noteRoutes from "./routes/nouteRoutes.js";
import authRoutes from "./routes/authRoutes.js";
dotenv.config();//
connectDb();
const app = express();

const PORT = process.env.PORT;
app.use(express.json());
app.use("/api/notes/",noteRoutes);
app.use("/api/auth/",authRoutes) 
// app.use("/api/auth/",authRoute);
// app.use("/api/blog/",blogRoutes);
// app.get("/api/notes",(req,res)=>{
//     res.send("yes!.. you are able to get the all the notes");
// })
// app.post("/api/notes",(req,res)=>{
//     res.send("yes!.. you are able to create or store the data inside the database");
// })
// app.put("/api/notes/:id",(req,res)=>{
//     res.send("yes!... you are able to update the data inside the existing data in the database");
// })
// app.delete("/api/notes/:id",(req,res)=>{
//     res.send("yes!... you are able to delete the particular data from the database");
// })

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})