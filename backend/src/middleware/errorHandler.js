module.exports = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'O corpo da requisição não contém JSON válido.' });
  }
  if (error.code === 'P2002') {
    return res.status(409).json({ error: 'Já existe um registro com esses dados.' });
  }
  if (error.code === 'P2003' || error.code === 'P2000' || error.name === 'PrismaClientValidationError') {
    return res.status(400).json({ error: 'Dados inválidos para persistência.' });
  }
  if (error.code === 'P2025') return res.status(404).json({ error: 'Registro não encontrado.' });
  console.error(error);
  return res.status(500).json({ error: 'Erro interno do servidor.' });
};
