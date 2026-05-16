const express = require('express');
const cardapio = require('./data/pizzas'); 

const app = express();
app.use(express.json()); 


app.get('/', (req, res) => {
  res.send("API da Pizzaria Online rodando com sucesso!");
});


app.get('/pizzas', (req, res) => {
  res.json(cardapio);
});


app.get('/pizzas/:id', (req, res) => {
  const pizza = cardapio.find(p => p.id === parseInt(req.params.id));
  if (!pizza) return res.status(404).json({ erro: "Pizza não encontrada" });
  res.json(pizza);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor iniciado em http://localhost:${PORT}`);
});