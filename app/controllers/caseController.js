import { Case } from '../models/Case.js';
import { Customer } from '../models/Customer.js';

export async function createCase(req, res, next) {
  try {
    const { customer_id, assigned_to, priority, status } = req.body;
    if (!customer_id) return res.status(400).json({ success: false, message: 'customer_id is required' });

    const exists = await Customer.findById(customer_id);
    if (!exists) return res.status(400).json({ success: false, message: 'Invalid customer_id' });

    const cs = await Case.create({ customer_id, assigned_to, priority, status });
    return res.status(201).json(cs.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function listCases(req, res, next) {
  try {
    const { page = 1, limit = 10, customerId = '', assignedTo = '', status = '', priority = '' } = req.query;
    const q = {};
    if (customerId) q.customer_id = customerId;
    if (assignedTo) q.assigned_to = new RegExp(`^${assignedTo}$`, 'i');
    if (status) q.status = status;
    if (priority) q.priority = priority;

    const docs = await Case.find(q)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return res.status(200).json(docs.map(d => d.toJSON()));
  } catch (err) {
    next(err);
  }
}

export async function getCase(req, res, next) {
  try {
    const doc = await Case.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Case not found' });
    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function updateCase(req, res, next) {
  try {
    const doc = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: 'Case not found' });
    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function deleteCase(req, res, next) {
  try {
    const doc = await Case.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Case not found' });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}
