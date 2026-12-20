
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const axios = require('axios');

const port = new SerialPort({
  path: 'COM5',
  baudRate: 9600
});

const parser = port.pipe(
  new ReadlineParser({ delimiter: '\n' })
);

const identificacao = "GABRIEL";

parser.on("data", async function (leitura) {

  let valor = Number(leitura.trim());

  if (isNaN(valor)) {
    console.log("Leitura inválida:", leitura);
    return;
  }

  const dados = {
    identificacao: identificacao,
    temperatura: valor
  };

  console.log("Enviando dados:", dados);

  try {
    const retorno = await axios.post(
      'https://api-atividade10.odiloncorrea.com',
      dados,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    console.log("Dados enviados com sucesso!");
    console.log("Resposta:", retorno.data);
    console.log("Status HTTP:", retorno.status);

  } catch (erro) {
    console.error("Erro ao enviar dados:");

    if (erro.response) {
      console.log("Status:", erro.response.status);
      console.log("Resposta:", erro.response.data);
    } else {
      console.log(erro.message);
    }
  }

  console.log("Temperatura recebida:", valor);
});

port.on("error", function (erro) {
  console.error("Erro na comunicação serial:", erro.message);
});
