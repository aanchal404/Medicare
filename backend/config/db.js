import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://aanchalyadav196_db_user:HChpj2Jmdlm4hWmx@cluster0.ni3rwfa.mongodb.net/MediCare")
    .then(() => {
        console.log("DB CONNECTED")
    })
}