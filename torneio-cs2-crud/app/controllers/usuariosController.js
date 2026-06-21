const service = require('../services/usuariosService');

async function listar(req, res) {
  const usuarios = await service.listar();
  res.json(usuarios);
}

async function buscarPorId(req, res) {
  const usuario = await service.buscarPorId(req.params.id);

  if (!usuario) {
    return res.status(404).json({ erro: 'Jogador não encontrado' });
  }

  return res.json(usuario);
}

async function criar(req, res) {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: 'Nickname e e-mail são obrigatórios' });
  }

  const usuario = await service.criar({ nome, email });
  return res.status(201).json(usuario);
}

async function atualizar(req, res) {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: 'Nickname e e-mail são obrigatórios' });
  }

  const usuario = await service.atualizar(req.params.id, { nome, email });

  if (!usuario) {
    return res.status(404).json({ erro: 'Jogador não encontrado' });
  }

  return res.json(usuario);
}

async function remover(req, res) {
  const removido = await service.remover(req.params.id);

  if (!removido) {
    return res.status(404).json({ erro: 'Jogador não encontrado' });
  }

  return res.status(204).send();
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  remover
};