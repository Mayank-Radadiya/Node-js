import ConnectDB from "./DB/DbConnection.js";
import express from "express";
import UserRouter from "./router/user.router.js";
const app = express();



ConnectDB();

app.use("/user", UserRouter);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
