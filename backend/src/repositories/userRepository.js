const prisma = require('../config/database');

exports.findByEmail = (email) => prisma.user.findUnique({ where: { email } });
exports.create = ({ name, email, passwordHash }) => prisma.user.create({
  data: { name, email, passwordHash },
  select: { id: true, name: true, email: true, createdAt: true, updatedAt: true },
});
