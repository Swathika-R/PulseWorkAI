/*import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB connected successfully')
    }
    catch (error) {
        console.log('MongoDB connection failed:', error.message)
        throw error
    }
}

export default connectDB
*/
///////////////////////////// 
/*
import mongoose from "mongoose"
import dns from "node:dns"

dns.setServers(["8.8.8.8", "8.8.4.4"])

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://sowbakyat:vFh5S4XHfBcPBvEh@cluster0.yysb1rv.mongodb.net/student-db")
        console.log("Database Connected")
    }
    /*
    catch (error) {
        console.log("Database connection failed:", error)
    }*/
/*
    catch (error) {
    console.log("Error name:", error.name)
    console.log("Error message:", error.message)
    console.log("Error reason:", error.reason)
}
}

export default connectDB*/

import mongoose from "mongoose";
import dns from "node:dns";
import dotenv from "dotenv";

dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connected");
    } catch (error) {
        console.log("Database connection failed:", error.message);
        throw error;
    }
};

export default connectDB;
