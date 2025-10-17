import express, { Router } from 'express';
import { isAuthenticated } from '../middlewares/isAuthenticated';
import { AuthController } from '../controllers/AuthController';

const authController = new AuthController();

const authRouter = Router();

authRouter.post('/login', authController.signIn);
authRouter.post('/logout', isAuthenticated, authController.signOut);
authRouter.get('/user', isAuthenticated, authController.user);

export default authRouter;
