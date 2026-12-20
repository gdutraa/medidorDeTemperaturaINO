# Medidor de Temperatura com Arduino

Projeto desenvolvido durante o ensino médio técnico na UFCI-MG (antigo CEFET-MG). Um sensor de temperatura conectado a um Arduino envia as leituras para uma API na internet, e um aplicativo mobile/web mostra a última temperatura registrada em tempo quase real.

## Como funciona

```
Sensor LM35 → Arduino → Node.js (porta serial) → API → App Ionic/Angular
```

1. O **Arduino** lê a temperatura e escreve o valor na porta serial.
2. O script **Node.js** (`bridge/`) lê a serial e envia cada leitura para a API via HTTP POST.
3. O **app Ionic/Angular** (`app/`) envia temperaturas manualmente e consulta a última leitura a cada 10 segundos.

## Estrutura

```
medidorDeTemperaturaINO/
├── arduino/sensor_temperatura/   # sketch do Arduino (.ino)
├── bridge/                       # ponte serial -> API (Node.js)
└── app/                          # aplicativo Ionic + Angular
```

## Tecnologias

Arduino (C++), Node.js, `serialport`, Axios, Angular, Ionic, TypeScript.

## Como rodar

### 1. Arduino
Abra `arduino/sensor_temperatura/sensor_temperatura.ino` na Arduino IDE, selecione a placa e a porta, e faça o upload. Ligação do LM35: pino 1 no 5V, pino 2 no A0, pino 3 no GND.

### 2. Ponte serial (Node.js)
```bash
cd bridge
npm install
node comunicacao.js
```
A porta serial está definida como `COM5` em `comunicacao.js`. Ajuste para a porta do seu computador.

### 3. Aplicativo
```bash
cd app
npm install
npm start
```

## Capturas de tela

_Adicione aqui prints do app e uma foto da montagem do Arduino._

## Observações

- As APIs usadas (`odiloncorrea.com`) foram fornecidas pelo professor para a atividade da disciplina.
- O código original do Arduino foi perdido; o sketch deste repositório foi reconstruído com a mesma lógica (leitura analógica, envio serial a 9600 baud).
- O arquivo `app/server.js` é um proxy experimental que não é usado pelo app.
