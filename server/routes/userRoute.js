import express from 'express';
import { isAuth, logout, register } from '../controllers/userController.js';
import { login } from '../controllers/userController.js';
import authUser from '../middleware/authUser.js';

const userRouter = express.Router(); //user router created API creation

userRouter.post('/register', register) //userController file madhe register funnction export kela ahe 
userRouter.post('/login', login)
userRouter.get('/is-auth', authUser, isAuth) //after is-auth immediatly check for authUser middleware
userRouter.get('/logout',authUser, logout)


export default userRouter;