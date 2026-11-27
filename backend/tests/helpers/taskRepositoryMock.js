let tasks = [];
let nextId = 1;

exports.findAllByUserId = async (userId) => tasks
  .filter((task) => task.userId === userId)
  .sort((a, b) => b.createdAt - a.createdAt);
exports.findOwnedById = async (id, userId) => tasks.find((task) => task.id === id && task.userId === userId) || null;
exports.create = async (data) => {
  const now = new Date();
  const task = { id: nextId++, status: 'pending', description: null, ...data, createdAt: now, updatedAt: now };
  tasks.push(task);
  return task;
};
exports.update = async (id, userId, data) => {
  const task = tasks.find((item) => item.id === id && item.userId === userId);
  if (!task) return { count: 0 };
  Object.assign(task, data, { updatedAt: new Date() });
  return { count: 1 };
};
exports.delete = async (id, userId) => {
  const existingLength = tasks.length;
  tasks = tasks.filter((task) => task.id !== id || task.userId !== userId);
  return { count: existingLength - tasks.length };
};
exports.reset = () => { tasks = []; nextId = 1; };
