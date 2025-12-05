import mongoose from "mongoose";

export async function connect() {
    try {
        await mongoose.connect(process.env.MONGO_URL!)
        const connection = mongoose.connection;
        connection.on("connected",()=>{
            console.log("MongoDB connected successfully")
        })
        connection.on("error",()=>{
            console.log("Mongodb connection failure . Make sure it is connected successfully")
            process.exit();
        })
    } catch (error) {
        console.log("Something went wrong");
        console.log(error);
    }
}