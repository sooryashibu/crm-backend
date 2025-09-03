import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';

export async function createUser(req, res, next) {
  try {
    const { username, email, password, role = 'user' } = req.body;
    if (!username || !email || !password) return res.status(400).json({ success: false, message: 'username, email and password are required' });

    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if (exists) return res.status(409).json({ success: false, message: 'User already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash, role });
    return res.status(201).json(user.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function listUsers(req, res, next) {
  try {
    const { page = 1, limit = 10, role = '', search = '' } = req.query;
    const q = {};
    if (role) q.role = role;
    if (search) q.username = new RegExp(search, 'i');

    const docs = await User.find(q)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return res.status(200).json(docs.map(d => d.toJSON()));
  } catch (err) {
    next(err);
  }
}

export async function getUser(req, res, next) {
  try {
    const doc = await User.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'User not found' });
    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    if (updates.password) {
      updates.passwordHash = await bcrypt.hash(updates.password, 10);
      delete updates.password;
    }

    if (updates.username || updates.email) {
      const exists = await User.findOne({
        $or: [
          { username: updates.username },
          { email: updates.email }
        ],
        _id: { $ne: id }
      });
      if (exists) return res.status(409).json({ success: false, message: 'username or email already exists' });
    }

    const doc = await User.findByIdAndUpdate(id, updates, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: 'User not found' });

    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const doc = await User.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'User not found' });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}
