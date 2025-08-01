import express from "express";
import { Router } from "express";
import { User } from "../model/user.model.js";

const UserRouter = Router(); // Create a new router instance

// Middleware for parsing JSON request bodies
UserRouter.use(express.json());

// POST route for registering a new user
UserRouter.post("/register", async (req, res) => {
  const { username, password, email, job } = req.body;

  // Check if all required fields are provided
  if (!username || !password || !email || !job) {
    return res.status(400).send("Please provide all fields");
  }

  try {
    // Create a new user
    const userInfo = await User.create({
      username,
      email,
      password,
      job,
    });

    // Send a success response with user information
    res.status(200).json(userInfo);
  } catch (error) {
    console.error("An error occurred while creating the user:", error.message);
    res.status(500).send("Failed to create user");
  }
});

// GET route to fetch all users
UserRouter.route("/").get(async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    console.error("An error occurred while fetching users:", error.message);
    res.status(500).send("Failed to fetch users");
  }
});//route.route("/").get()
// route.get()   both are same 

// GET route to fetch a specific user by ID
UserRouter.get("/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.status(200).json(user);
  } catch (error) {
    console.error(
      "An error occurred while fetching user by ID:",
      error.message
    );
    res.status(500).send("Failed to fetch user");
  }
});

// DELETE route to delete a user by ID
UserRouter.delete("/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    const deletedUser = await User.findByIdAndDelete(userId);
    if (!deletedUser) {
      return res.status(404).send("User not found");
    }
    res.status(200).send("User deleted successfully");
  } catch (error) {
    console.error("An error occurred while deleting user:", error.message);
    res.status(500).send("Failed to delete user");
  }
});

export default UserRouter;
