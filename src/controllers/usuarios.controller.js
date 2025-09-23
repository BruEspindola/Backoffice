const User = require('../models/usuario.model');
const jwt = require("jsonwebtoken");
const secret = "mysecret";

module.exports = {
  async index(req, res) {
    try {
      const users = await User.find();
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: "Erro ao listar usuários" });
    }
  },

  async details(req, res) {
    try {
      const { _id } = req.params;
      const user = await User.findById(_id);
      if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: "Erro ao buscar usuário" });
    }
  },

  async create(req, res) {
    try {
      const { name, email, password } = req.body;
      const existing = await User.findOne({ email });
      if (existing) return res.status(409).json({ error: "Email já cadastrado", user: existing });

      const user = await User.create({ name, email, password });
      res.status(201).json(user);
    } catch (err) {
      res.status(500).json({ error: "Erro ao criar usuário" });
    }
  },

  async delete(req, res) {
    try {
      const { _id } = req.params;
      const user = await User.findByIdAndDelete(_id);
      if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: "Erro ao deletar usuário" });
    }
  },

  async update(req, res) {
    try {
      const { _id, name, email, password } = req.body;
      const updated = await User.findByIdAndUpdate(_id, { name, email, password }, { new: true });
      if (!updated) return res.status(404).json({ error: "Usuário não encontrado" });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: "Erro ao atualizar usuário" });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(404).json({ status: 2, error: "E-mail não encontrado" });

      const same = await user.isCorrectPassword(password); // deve retornar Promise
      if (!same) return res.status(401).json({ status: 2, error: "Senha incorreta" });

      const payload = { email };
      const token = jwt.sign(payload, secret, { expiresIn: '24h' });
      res.cookie('token', token, { httpOnly: true });
      res.json({ status: 1, auth: true, token, idUser: user._id, userName: user.name });
    } catch (err) {
      console.log(err);
      res.status(500).json({ error: "Erro no login" });
    }
  },

  async checkToken(req, res) {
    const token = req.body.token || req.query.token || req.cookies.token || req.headers['x-access-token'];
    if (!token) return res.status(401).json({ status: 401, msg: 'Não autorizado' });

    jwt.verify(token, secret, (err) => {
      if (err) return res.status(401).json({ status: 401, msg: 'Não autorizado' });
      res.json({ status: 200 });
    });
  },

  async destroyToken(req, res) {
    const token = req.headers.token;
    if (token) res.cookie('token', null, { httpOnly: true });
    else return res.status(401).send("Logout não autorizado!");
    res.send("Sessão finalizada");
  }
};