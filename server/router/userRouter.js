const express = require('express')
const { getUsers , addUser } = require("../controllers/userController");
const authenticate = require('../middlewares/auth');

const userRouter = express.Router()

userRouter.get('/users' ,authenticate, getUsers)
userRouter.post('/users' , addUser)

module.exports = userRouter