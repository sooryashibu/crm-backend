import mongoose from 'mongoose';

const ContactInfoSchema = new mongoose.Schema({
  email: { type: String, trim: true },
  phone: { type: String, trim: true },
}, { _id: false });

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  contact_info: { type: ContactInfoSchema, default: {} },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

CustomerSchema.set('toJSON', {
  transform: function (doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  }
});

export const Customer = mongoose.model('Customer', CustomerSchema);
