const mongoose = require("mongoose");

async function connectDB() {
 
   // await mongoose.connect("mongodb+srv://rudrasuman0001_db_user:Y5oxzR6SDtFDRpUS@backend.t5b13b4.mongodb.net/ ");
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database connected");
    } catch (err) {
        console.error("Database connection error:", err);
        
    }
    
 
}

module.exports = connectDB;