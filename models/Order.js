const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
  buyerId:    { type: String, required: true },
  buyerName:  { type: String },
  sellerId:   { type: String },
  shopName:   { type: String },
  address:    { type: String },
  totalPrice: { type: Number },
  status:     { type: String, default: 'pending' }, // pending / completed
  items: [{
    name:  String,
    qty:   Number,
    price: Number
  }]
}, { timestamps: true });
module.exports = mongoose.model('Order', OrderSchema);