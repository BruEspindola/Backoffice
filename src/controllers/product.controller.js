const Product = require('../models/product.model');

module.exports = {
  async index(req, res) {
    try {
      const products = await Product.find();
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar produtos' });
    }
  },

  async details(req, res) {
    try {
      const { _id } = req.params;
      const product = await Product.findById(_id);
      if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar produto' });
    }
  },

  async create(req, res) {
    try {
      const {
        nameWine, describe, harvest, type, grape, country, region,
        winery, minPrice, maxPrice, priceAvg, tagsHarm
      } = req.body;

      const existing = await Product.findOne({ nameWine });
      if (existing) return res.status(409).json({ error: 'Produto já existe', product: existing });

      const product = await Product.create({
        nameWine, describe, harvest, type, grape, country, region,
        winery, minPrice, maxPrice, priceAvg, tagsHarm
      });

      res.status(201).json(product);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao criar produto' });
    }
  },

  async delete(req, res) {
    try {
      const { _id } = req.params;
      const product = await Product.findByIdAndDelete(_id);
      if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao deletar produto' });
    }
  },

  async update(req, res) {
    try {
      const { _id, nameWine, describe, harvest, type, grape, country, region, winery, minPrice, maxPrice, priceAvg, tagsHarm } = req.body;

      const updated = await Product.findByIdAndUpdate(
        _id,
        { nameWine, describe, harvest, type, grape, country, region, winery, minPrice, maxPrice, priceAvg, tagsHarm },
        { new: true }
      );

      if (!updated) return res.status(404).json({ error: 'Produto não encontrado' });

      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
  }
};