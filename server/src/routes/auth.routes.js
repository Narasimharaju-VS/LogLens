import express from 'express';
import { registerUser } from '../controllers/auth.controller.js';
import { validateRegister } from '../middleware/auth.validation.js';

const router = express.Router();

router.post('/register', validateRegister, registerUser);

export default router;