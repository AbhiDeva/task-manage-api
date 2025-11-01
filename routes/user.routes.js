import express from 'express';
import { getCurrentUser, loginUser, registerUser, updatePassword, updateProfile } from '../controllers/userController.js';
import checkAuth from '../middleware/auth.js';

const userRouter = express.Router();


// Public links
userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);

//Private Links

userRouter.get('/me', checkAuth, getCurrentUser);
userRouter.put('/profile', checkAuth, updateProfile);
userRouter.put('/password', checkAuth, updatePassword);

export default userRouter;
