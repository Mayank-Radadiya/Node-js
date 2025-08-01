import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const ConnectDB = async function () {
  try {
    const connection = await mongoose.connect(
      `${process.env.MONGODB_URI}/${process.env.DB_NAME}`
    );
    console.log("MongoDBConnection: ", connection.connection.host);
  } catch (error) {
    console.error("MongoDB Connection Error: ", error);
    // throw error
    process.exit(1);
  }
};

export default ConnectDB;
