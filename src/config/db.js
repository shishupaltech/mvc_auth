import mongoose from "mongoose";
const connectDb = async()=>{
    try {
        // we will write the code for connecting the mongodb
        await mongoose.connect(process.env.MONGO_URL);
        console.log("mongodb is connected successfully!...");
    } catch (error) {
        // here we will handle the error 
        console.error("Error in connecting mongodb: ",error.message);
        process.exit(1)// terminate on failure.
    }
}
export default connectDb;