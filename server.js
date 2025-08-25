const express = require('express');
const path = require('path');
const app = express();

// Servir arquivos estáticos da pasta build
app.use(express.static(path.join(__dirname, 'build')));

// Rota para todas as requisições
app.get('/*', function (req, res) {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
}); 