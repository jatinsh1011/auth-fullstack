const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const jwt = require("jsonwebtoken");

const authenticate = asyncHandler(async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    throw new ApiError(404, "Token invalid");
  }
  const decoded = jwt.verify(token, process.env.JSON_KEY);
  const user = await User.findOne({name : decoded.name})
  if (!user) {
    throw new ApiError(401, "Unauthorized - User Not Found");
  }
  req.user = user;
  next();
});

module.exports = authenticate;
