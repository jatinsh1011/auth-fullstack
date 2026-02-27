const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDb = require("./db/connectDb");
const cookieParser = require("cookie-parser");
const userRouter = require("./router/userRouter");
const loginRouter = require("./router/loginRouter");

const app = express();
dotenv.config();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))
app.use('/app' , userRouter)
app.use('/app' , loginRouter)
app.use((err, req, res, next) => {
  res
    .status(err.statusCode || 500)
    .json({ statusCode: err.statusCode, message: err.message });
});

connectDb().then(() => {
  app.listen(process.env.PORT, (req, res) => {
    console.log(`Server started on port no ${process.env.PORT}`);
  });
});
