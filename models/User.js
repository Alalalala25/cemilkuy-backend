const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone:    { type: String, required: true },
  role:     { type: String, default: 'member' }, // member / seller / admin
  shopName: { type: String },
  balance:  { type: Number, default: 0 },
  favorites:[ String ] // array of product IDs
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);