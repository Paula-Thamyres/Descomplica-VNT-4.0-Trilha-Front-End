// Converta uma temperatura de Fahrenheit para Celsius: C = (5/9) * (F - 32)

import { createInterface } from 'node:readline/promises';

const ABSOLUTE_ZERO_F = -459.67;

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askFahrenheit(question) {
  while (true) {
    const answer = (await terminal.question(question)).trim().replace(',', '.');
    const temperature = Number(answer);

    if (answer !== '' && Number.isFinite(temperature) && temperature >= ABSOLUTE_ZERO_F) {
      return temperature;
    }

    console.log('Valor inválido. Digite uma temperatura a partir de -459,67.');
  }
}

function toCelsius(fahrenheit) {
  return (5 / 9) * (fahrenheit - 32);
}

function formatNumber(number) {
  return number.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}

const fahrenheit = await askFahrenheit('Informe a temperatura em Fahrenheit: ');
terminal.close();

console.log(`${formatNumber(fahrenheit)} °F = ${formatNumber(toCelsius(fahrenheit))} °C`);
