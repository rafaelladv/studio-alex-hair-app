const express = require('express');
const app = express();
const port = 19006;

app.use(express.json());

app.post('/clientes', (req, res) => {
  const cliente = req.body;
  // Aqui você pode implementar a lógica para salvar os dados do cliente em um banco de dados
  // ou qualquer outra ação necessária

  // Exemplo de resposta com sucesso
  res.status(200).json({ message: 'Cliente cadastrado com sucesso' });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
