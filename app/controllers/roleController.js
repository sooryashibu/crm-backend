import { Role } from '../models/Role.js';

export async function createRole(req, res, next) {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'name is required' });

    const exists = await Role.findOne({ name });
    if (exists) return res.status(409).json({ success: false, message: 'role already exists' });

    const role = await Role.create({ name, description });
    return res.status(201).json(role.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function listRoles(req, res, next) {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    const q = {};
    if (search) q.name = new RegExp(search, 'i');

    const docs = await Role.find(q)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return res.status(200).json(docs.map(d => d.toJSON()));
  } catch (err) {
    next(err);
  }
}

export async function getRole(req, res, next) {
  try {
    const doc = await Role.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Role not found' });
    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function updateRole(req, res, next) {
  try {
    const doc = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: 'Role not found' });
    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function deleteRole(req, res, next) {
  try {
    const doc = await Role.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Role not found' });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}
