const express = require('express');
const usuariosRoutes = require('./routes/usuarios');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/usuarios', usuariosRoutes);

app.listen(3000, () => {
  console.log('API rodando na porta 3000');
});