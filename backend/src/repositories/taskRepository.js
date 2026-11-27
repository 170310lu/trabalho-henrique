const prisma = require('../config/database');

exports.findAllByUserId = (userId) => prisma.task.findMany({
  where: { userId },
  orderBy: { createdAt: 'desc' },
});

exports.findOwnedById = (id, userId) => prisma.task.findFirst({ where: { id, userId } });

exports.create = (data) => prisma.task.create({ data });

exports.update = (id, userId, data) => prisma.task.updateMany({
  where: { id, userId },
  data,
});

exports.delete = (id, userId) => prisma.task.deleteMany({ where: { id, userId } });
