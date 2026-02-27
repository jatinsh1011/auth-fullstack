const User = require("../models/User");
const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const loginHandler = asyncHandler(async (req, res, next) => {
  const { name, password } = req.body;
  const user = await User.findOne({ name });
  if (!user) {
    throw new ApiError(404, "Not Found");
  }

  if (user.password != password) {
    throw new ApiError(404, "Password Incorrect");
  }
  const token = jwt.sign({ name: user.name }, process.env.JSON_KEY, {
    expiresIn: "1h",
  });
  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
  });
  res.json(new ApiResponse(200, "Logged In Successfully", []));
});
const logoutHandler = asyncHandler(async (req, res, next) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
  });

  res.status(200).json({
    message: "Logged out successfully",
  });
});

module.exports = { loginHandler, logoutHandler };
