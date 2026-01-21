const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../Models/User");

const generateAccessToken = (userId) =>
  jwt.sign({userId}, process.env.ACCESS_SECRET, { expiresIn: "1m" });

const generateRefreshToken = (userId) => jwt.sign({userId}, process.env.REFRESH_SECRET, { expiresIn: "7d" });

exports.register = async (req, res) => {
  try {
    const {email, password} = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({email, password: hashedPassword});
    res.status(201).json({message: "User registered successfully", userId: user._id});
  } catch (error) {
    res.status(500).json({message: "Registration failed", error: error.message});
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({email});
    if(!user){
      return res.status(404).json({message: "User not found"});
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    user.refreshToken = refreshToken;
    await user.save();

    res.json({accessToken, refreshToken});
  } catch (error) {
    res.status(500).json({message: "Login failed", error: error.message});
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token required" });
    }

    jwt.verify(refreshToken, process.env.REFRESH_SECRET);

    const user = await User.findOne({ refreshToken });
    if (!user) {
      return res.status(403).json({ message: "Invalid refresh token" });
    }

    const newAccessToken = generateAccessToken(user._id);
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(500).json({message: "Token refresh failed", error: error.message});
  }
};
  
