const taskRepository = require('../repositories/taskRepository');
const ownerId = (req) => ({ id: Number(req.params.id), userId: Number(req.auth.sub) });
const taskFields = ['title', 'description', 'status'];
const taskData = (body) => Object.fromEntries(
  Object.entries(body).filter(([field]) => taskFields.includes(field)),
);

exports.list = async (req, res, next) => {
  try {
    const tasks = await taskRepository.findAllByUserId(Number(req.auth.sub));
    return res.json({ data: tasks });
  } catch (error) { return next(error); }
};

exports.get = async (req, res, next) => {
  try {
    const { id, userId } = ownerId(req);
    const task = await taskRepository.findOwnedById(id, userId);
    if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });
    return res.json({ data: task });
  } catch (error) { return next(error); }
};

exports.create = async (req, res, next) => {
  try {
    const task = await taskRepository.create({ ...taskData(req.body), userId: Number(req.auth.sub) });
    return res.status(201).json({ data: task });
  } catch (error) { return next(error); }
};

exports.update = async (req, res, next) => {
  try {
    const { id, userId } = ownerId(req);
    const task = await taskRepository.findOwnedById(id, userId);
    if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });
    const result = await taskRepository.update(id, userId, taskData(req.body));
    if (result.count === 0) return res.status(404).json({ error: 'Tarefa não encontrada.' });
    const updatedTask = await taskRepository.findOwnedById(id, userId);
    return res.json({ data: updatedTask });
  } catch (error) { return next(error); }
};

exports.remove = async (req, res, next) => {
  try {
    const { id, userId } = ownerId(req);
    const result = await taskRepository.delete(id, userId);
    if (result.count === 0) return res.status(404).json({ error: 'Tarefa não encontrada.' });
    return res.status(204).send();
  } catch (error) { return next(error); }
};
