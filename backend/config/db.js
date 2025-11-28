import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect("mongodb+srv://meghana:1234@cluster0.f5yzlk3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    .then(()=>{console.log("Connected to mongoDb")})
}