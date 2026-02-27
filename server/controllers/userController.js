const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find();
  res.json(new ApiResponse(200, "Found users", users));
});
const addUser = asyncHandler(async (req, res, next) => {
  const { name, password } = req.body;
  if (!name || !password) {
    throw new ApiError(400, "Name and password required");
  }
  const user = new User({ name, password });
  const returnedUser = await user.save();
  res.json(new ApiResponse(200, "User added", returnedUser));
});
module.exports = { getUsers, addUser };
