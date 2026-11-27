let users = [];
let nextId = 1;

exports.findByEmail = async (email) => users.find((user) => user.email === email) || null;
exports.create = async (data) => {
  if (users.some((user) => user.email === data.email)) {
    const error = new Error('Unique constraint failed');
    error.code = 'P2002';
    throw error;
  }
  const user = { id: nextId++, ...data, createdAt: new Date(), updatedAt: new Date() };
  users.push(user);
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt, updatedAt: user.updatedAt };
};
exports.reset = () => { users = []; nextId = 1; };
