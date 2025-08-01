import { User } from "../models/user.model.js";
import { setUser } from "../service/auth.js";
import ApiResponse from "../Utils/ApiResponse.js";

const RegisterUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate input (basic example, consider more validation)
    if (!username || !email || !password) {
      return res
        .status(400)
        .json(new ApiResponse(400, null, "All fields are required"));
    }

    // Create new user
    const user = await User.create({ username, email, password });
    res.status(200).render("home", { user });

    //
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json(new ApiResponse(500, null, "Internal Server Error"));
  }
};

const LoginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  
   const token = setUser(user);
  res.cookie("uid", token);

  if (!user) {
    return res
      .status(401)
      .json(new ApiResponse(401, "Invalid email or password"));
  }
  res.render("main");
};

export { RegisterUser, LoginUser };
