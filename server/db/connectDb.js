const mongoose = require("mongoose");
const ApiError = require("../utils/ApiError");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongoose Connected");
  } catch (error) {
    console.error("Mongo connection error:", error); 
    throw new ApiError(300, "Mongoose not connected");
  }
};

module.exports = connectDb;
