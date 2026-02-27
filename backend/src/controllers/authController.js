import { validationResult } from 'express-validator';
import { loginUser, registerUser } from '../services/authService.js';

export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const result = await registerUser(req.body);
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
};
