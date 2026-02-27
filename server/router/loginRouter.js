const express = require('express')
const {loginHandler , logoutHandler} = require('../controllers/loginController')

const loginRouter = express.Router()

loginRouter.post('/login' , loginHandler)
loginRouter.get('/logout' , logoutHandler)

module.exports = loginRouter