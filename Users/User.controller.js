const UserModel = require("../models/User");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// Create a new user
const signUpUser = async (req, res) => {
  let { password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  password = passwordHash;
  try {
    const user = new UserModel(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).send({ error: "ERROR : " + error.message });
  }
};

//login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userIsPresent = await UserModel.findOne({ email });
    if (!userIsPresent) {
      throw new Error("Invalid credentials");
    }
    // const isPasswordValid = await bcrypt.compare(
    //   password,
    //   userIsPresent.password
    // );
    const isPasswordValid = await userIsPresent.validatePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    } else {
      // const token = jwt.sign(
      //   { id: userIsPresent._id, role: userIsPresent.role },
      //   "your_jwt_secret_key",
      //   { expiresIn: "24h" }
      // );

      const token = await userIsPresent.getJWT();
      res.cookie("token", token);
      res
        .status(200)
        .json({ message: "Login successful", user: userIsPresent });
    }
  } catch (error) {
    res.status(400).send({ error: "ERROR : " + error.message });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update user
const updateUser = async (req, res) => {
  let { password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  password = passwordHash;
  try {
    const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const user = await UserModel.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
// get all users
const getAllUsers = async (req, res) => {
  try {
    if (!isTokenValid) {
      throw new Error("Invalid token");
    }
    const users = await UserModel.find();
    res.json(users);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  signUpUser,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
  getAllUsers,
  getUserProfile,
};
