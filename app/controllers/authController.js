import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { signToken } from '../services/tokenService.js';

export async function register(req, res, next) {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'username, email and password are required' });
    }

    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if (exists) return res.status(409).json({ success: false, message: 'User already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash, role: role || 'user' });

    return res.status(201).json(user.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const token = signToken(
      { sub: user.id, username: user.username, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      process.env.JWT_EXPIRES_IN || '1d'
    );

    return res.status(200).json({ token });
  } catch (err) {
    next(err);
  }
}

export async function me(req, res, next) {
  try {
    return res.status(200).json(req.user);
  } catch (err) {
    next(err);
  }
}
