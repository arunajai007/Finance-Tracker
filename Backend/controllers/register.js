const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if user exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      email,
      password: hashedPassword
    });

    res.status(201).json({
      msg: "User registered successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = register;