import User from "../models/user.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";
export const register = async(req,res)=>{
    try {
        const {username,email,password} = req.body;
    //     // find the user 
        const existingUser = await User.find({email});
        if(existingUser){
            res.status(400).json({message:"user already exist"});
        }
    //     // create hasshed 
        const hashedPassword = await bcrypt.hash(password,10);
    //     // create user
        const user = await User.create({username,email,password:hashedPassword});
        res.status(201).json({message:"user register successfully!.."});
    } catch (error) {
        console.log("Error in register controller!..", error.message);
        res.status(500).json({message:"internal server error"});
    }
}
export const login = async(req,res)=>{
    try {
        const{email,password} = req.body;
        // find user
        const user = await User.find({email});
        if(!user){
            res.status(401).json({message:"invalid email or password"});
        }
        // compare password
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            res.status(401).json({message:"invalid email or password"});
        }

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET, {expiresIn:"1d"});
        res.status(200).json({message:"user login successfully!..",token});
    } catch (error) {
        console.log("Error in register controller!..", error.message);
        res.status(500).json({message:"internal server error"});
    }
}