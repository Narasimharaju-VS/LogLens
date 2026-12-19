import { z } from 'zod';
import { ApiError } from './errorHandler.js';

const registerSchema = z.object({
  name: z.string()
    .trim()
    .min(2, 'Name must contain at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters'),

  email: z.string()
    .trim()
    .email('Please provide a valid email address')
    .toLowerCase(),

  password: z.string()
    .min(8, 'Password must contain at least 8 characters'),
});

export const validateRegister = (req, _res, next) => {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));

    return next(new ApiError(400, JSON.stringify(errors)));
  }

  req.body = result.data;
  next();
};