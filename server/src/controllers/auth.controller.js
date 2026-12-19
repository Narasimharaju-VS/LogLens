import bcrypt from 'bcryptjs';
import User from '../models/User.model.js';
import { ApiError } from '../middleware/errorHandler.js';

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  // Check whether the email already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, 'Email is already registered');
  }

  // Hash the password
  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create user in MongoDB
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  // Send response without password
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    },
  });
};