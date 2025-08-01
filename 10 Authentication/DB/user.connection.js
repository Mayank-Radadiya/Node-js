import mongoose from "mongoose";
import  ApiError  from "../Utils/ApiError.js";
import dotenv from "dotenv";

dotenv.config();

const DBconnection = async (req, res) => {
  try {
    const connection = await mongoose.connect(
      `${process.env.MONGODB_URI}/${process.env.DB_NAME}`
    );
    console.log("Successfully connected", connection.connection.host);
  } catch (error) {
    throw new ApiError(500, "Couldn't connect to MongoDB");
  }
};

export default DBconnection