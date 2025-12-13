const validator = require("validator");

const validateSignUpData = (req, res, next) => {
  const { firstName, lastName, email, password } = req.body;

  // 400 → Bad Request
  if (!firstName || !lastName) {
    return res.status(400).json({
      status: 400,
      error: "Name is not valid",
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      status: 400,
      error: "Email is not valid",
    });
  }

  if (!validator.isStrongPassword(password)) {
    return res.status(400).json({
      status: 400,
      error:
        "Password is not strong. It must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one symbol.",
    });
  }

  next();
};

module.exports = { validateSignUpData };
