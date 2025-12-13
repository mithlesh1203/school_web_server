//UserRouter
const express = require("express");
const {
  signUpUser,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
  getAllUsers,
  getUserProfile,
} = require("../Users/User.controller");
const { validateSignUpData } = require("../utility/validation");
const { userAuth } = require("../middlewares/auth");

const router = express.Router();

router.post("/", validateSignUpData, signUpUser);
router.get("/", loginUser);
router.get("/all", userAuth, getAllUsers);
router.get("/:id", userAuth, getUserById);
router.put("/:id", userAuth, updateUser);
router.delete("/:id", userAuth, deleteUser);
router.patch("/:id", userAuth, updateUser);
router.get("/profile/me", userAuth, getUserProfile);

module.exports = router;
