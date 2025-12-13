const mongoose = require("mongoose");

const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (value) => validator.isEmail(value),
        message: "Invalid email format",
      },
    },
    password: {
      type: String,
      required: true,
      validate: {
        validator: (value) => validator.isStrongPassword(value),
        message:
          "password is not strong it should contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one symbol :",
      },
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);
userSchema.methods.getJWT = async function () {
  const jwt = require("jsonwebtoken");
  const token = await jwt.sign(
    { id: this._id, role: this.role },
    "your_jwt_secret_key",
    { expiresIn: "24h" }
  );
  return token;
};

userSchema.methods.validatePassword = async function (passwordInputByUser) {
  const bcrypt = require("bcrypt");
  return await bcrypt.compare(passwordInputByUser, this.password);
};
const UserModel = mongoose.model("User", userSchema);

module.exports = UserModel;
