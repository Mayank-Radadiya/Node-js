import mongoose from "mongoose";
import dotenv from "dotenv";

 dotenv.config();

 export const DBconnection = async function() {
    try {
      const connection =  await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`);
        console.log("MongoDB Connected", connection.connection.host);
    } catch (error) {
        console.log(`MongoDB connection Error: ${error}`);
        throw new error
    }
}
