import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config()

const Connection = async () => {
    try {
        await mongoose.connect(process.env.URL)

        console.log("Database connected successfully")
    } catch(err){
        console.log("Error while connecting to the database" + err)
        process.exit(1);
}
}

Connection();