import { User } from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const registerUser = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ name, email, mobile, password: hashed });
    await user.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' }, err.message);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ userID: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });
    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
      maxAge: 1 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: 'Login successful',
      token,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' }, err.message);
  }
};

export const getUserDetails = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: 'No token' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET); // { userID: ... }
    const user = await User.findOne({ _id: decoded.userID });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' }, err.message);
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie('token', '', {
      // tokenを空に
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
      expires: new Date(0), // 1970-01-01T00:00:00.000Z
    });

    res.status(200).json({ message: 'Logout successful' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' }, err.message);
  }
};
