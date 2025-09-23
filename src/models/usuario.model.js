const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}, {
  timestamps: true
});

// Hash antes de salvar
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Hash antes de update via findOneAndUpdate
UserSchema.pre('findOneAndUpdate', async function(next) {
  const update = this.getUpdate();
  if (update.password) {
    const pass = update.password + '';
    if (pass.length < 55) { // evita re-hash de hash existente
      update.password = await bcrypt.hash(pass, 10);
    }
  }
  next();
});

// Método para verificar senha
UserSchema.methods.isCorrectPassword = async function(pass) {
  return await bcrypt.compare(pass, this.password);
};

const Usuario = mongoose.model('Usuario', UserSchema);
module.exports = Usuario;