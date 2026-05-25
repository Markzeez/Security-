import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const adminLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    const adminUsername = process.env.ADMIN_USERNAME || 'admin.secure';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';

    if (username !== adminUsername) {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const isValid = password === adminPassword;
    if (!isValid) {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      { username: adminUsername },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      admin: { username: adminUsername, role: 'Security Lead' },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const verifyToken = async (req: Request, res: Response): Promise<void> => {
  res.json({ success: true, message: 'Token is valid' });
};
