const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  nameWine: { type: String, required: true },
  describe: { type: String },
  harvest: { type: String },
  type: { type: String },
  grape: { type: String },
  country: { type: String },
  region: { type: String },
  winery: { type: String },
  minPrice: { type: Number, min: 0 },
  maxPrice: { type: Number, min: 0 },
  priceAvg: { type: Number, min: 0 },
  tagsHarm: [{ type: String }]
}, {
  timestamps: true
});

const Product = mongoose.model('Product', ProductSchema);

module.exports = Product;