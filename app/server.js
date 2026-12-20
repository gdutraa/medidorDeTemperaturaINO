const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

app.use(cors({
  origin: 'http://localhost:8100'
}));

app.use(express.json());

app.post('/api/temperatura', async (req, res) => {
  try {
    const resposta = await axios.post(
      'https://api-arduino.odiloncorrea.com/',
      {
        valor: req.body.valor,
        identificacao: req.body.identificacao
      }
    );

    res.json(resposta.data);

  } catch (erro) {
    console.log('Erro ao enviar para API:', erro.message);

    res.status(500).json({
      mensagem: 'Erro ao comunicar com a API'
    });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
