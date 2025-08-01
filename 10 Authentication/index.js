import express from "express";
import path from "path";
import { router as registerUserRouter } from "./router/user.router.js";
import DBconnection from "./DB/user.connection.js";
import { LoginUser } from "./controllers/user.controller.js";
import cookieParser from "cookie-parser";

const app = express();
const PORT = 3000;

// Establish database connection
DBconnection();

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// Routes
app.use("/user", registerUserRouter);
app.use("/user/login", LoginUser);

//----------------------------------------------------------------
app.get("/register", (req, res) => {
  res.render("user");
});

//http://localhost:3000/register    ---- register
// http://localhost:3000/login     ----- LoginUser

// http://localhost:3000/user/login  -- main page

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/", (req, res) => {
  res.render("homepage");
});
// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
