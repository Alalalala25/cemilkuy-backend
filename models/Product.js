const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  sellerId:    { type: String, required: true },
  shopName:    { type: String },
  name:        { type: String, required: true },
  category:    { type: String },
  price:       { type: Number },
  stock:       { type: Number, default: 0 },
  description: { type: String },
  imageUrl:    { type: String }, // base64 string
  prodDate:    { type: Date },
  expDate:     { type: Date }
}, { timestamps: true });
module.exports = mongoose.model('Product', ProductSchema);