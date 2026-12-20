/*
  Medidor de Temperatura - Arduino + LM35

  Lê a temperatura do sensor LM35 e envia o valor (em °C) pela porta serial,
  um valor por linha. O script Node (bridge/comunicacao.js) lê essas linhas
  e envia cada leitura para a API.

  Ligação do LM35 (face plana virada pra você):
    Pino 1 (esquerda) -> 5V
    Pino 2 (meio)     -> A0
    Pino 3 (direita)  -> GND

  Placa: Arduino Uno (referência analógica interna de 1,1 V).
  Obs: reconstruído a partir do projeto original, que foi perdido.
*/

const int PINO_SENSOR = A0;
const unsigned long INTERVALO_MS = 10000;  // 1 leitura a cada 10 s
const int AMOSTRAS = 10;                   // média de várias leituras reduz ruído

void setup() {
  Serial.begin(9600);                      // mesmo baudRate do comunicacao.js
  analogReference(INTERNAL);               // 1,1 V: mais precisão para o LM35 (10 mV/°C)
}

float lerTemperatura() {
  long soma = 0;

  for (int i = 0; i < AMOSTRAS; i++) {
    soma += analogRead(PINO_SENSOR);
    delay(10);
  }

  float leitura = soma / (float) AMOSTRAS;

  // LM35: 10 mV por °C. Com referência de 1,1 V e ADC de 10 bits:
  // temperatura = leitura * (1,1 / 1024) * 100
  return leitura * (1.1 / 1024.0) * 100.0;
}

void loop() {
  float temperatura = lerTemperatura();

  Serial.println(temperatura, 1);          // ex: 26.4 (uma linha por leitura)

  delay(INTERVALO_MS);
}
