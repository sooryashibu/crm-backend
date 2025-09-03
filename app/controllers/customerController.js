import { Customer } from '../models/Customer.js';

export async function createCustomer(req, res, next) {
  try {
    const { name, contact_info, status } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'name is required' });

    const customer = await Customer.create({ name, contact_info, status });
    return res.status(201).json(customer.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function listCustomers(req, res, next) {
  try {
    const { page = 1, limit = 10, status = '', search = '' } = req.query;
    const q = {};
    if (status) q.status = status;
    if (search) q.name = new RegExp(search, 'i');

    const docs = await Customer.find(q)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return res.status(200).json(docs.map(d => d.toJSON()));
  } catch (err) {
    next(err);
  }
}

export async function getCustomer(req, res, next) {
  try {
    const doc = await Customer.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Customer not found' });
    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function updateCustomer(req, res, next) {
  try {
    const doc = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: 'Customer not found' });
    return res.status(200).json(doc.toJSON());
  } catch (err) {
    next(err);
  }
}

export async function deleteCustomer(req, res, next) {
  try {
    const doc = await Customer.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Customer not found' });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}
