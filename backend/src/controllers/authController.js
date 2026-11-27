const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await userRepository.findByEmail(normalizedEmail);
    if (existing) return res.status(409).json({ error: 'Este e-mail já está cadastrado.' });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await userRepository.create({ name: name.trim(), email: normalizedEmail, passwordHash });
    return res.status(201).json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    return next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await userRepository.findByEmail(email.trim().toLowerCase());
    const validPassword = user && await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) return res.status(401).json({ error: 'E-mail ou senha incorretos.' });

    const secret = process.env.JWT_SECRET;
    if (!secret) return res.status(500).json({ error: 'JWT_SECRET não configurado no ambiente.' });
    const token = jwt.sign({ sub: String(user.id), email: user.email }, secret, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    });
    return res.json({ token, tokenType: 'Bearer', expiresIn: process.env.JWT_EXPIRES_IN || '1h', user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    return next(error);
  }
};
