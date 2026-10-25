// Lê uma temperatura em Fahrenheit e converte para Celsius: C = (5/9)·(F − 32).
// Uso: node 03-fahrenheit-celsius.js

import { createInterface } from 'node:readline';

const LOCALE = 'pt-BR';
const DECIMAL_PLACES = 2;
const NUMBER_FORMAT = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/;

const WATER_FREEZING_POINT_F = 32;
const FAHRENHEIT_TO_CELSIUS_RATIO = 5 / 9;

// Zero absoluto: a menor temperatura possível na física. Abaixo disso, o valor não existe.
const ABSOLUTE_ZERO_F = -459.67;

function formatNumber(value) {
  return value.toLocaleString(LOCALE, {
    minimumFractionDigits: DECIMAL_PLACES,
    maximumFractionDigits: DECIMAL_PLACES,
    signDisplay: 'negative',
  });
}

function parseFahrenheit(text) {
  const value = text.trim();

  if (value === '') return { error: 'Digite uma temperatura.' };
  if (!NUMBER_FORMAT.test(value)) {
    return { error: `"${value}" não é um número válido. Use, por exemplo, 98,6 ou -40.` };
  }

  const fahrenheit = Number(value.replace(',', '.'));

  if (!Number.isFinite(fahrenheit)) return { error: 'O valor é grande demais.' };
  if (fahrenheit < ABSOLUTE_ZERO_F) {
    return {
      error: `A temperatura não pode ser menor que o zero absoluto (${formatNumber(ABSOLUTE_ZERO_F)} °F).`,
    };
  }

  return { fahrenheit };
}

function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - WATER_FREEZING_POINT_F) * FAHRENHEIT_TO_CELSIUS_RATIO;
}

async function askFahrenheit(terminal) {
  terminal.setPrompt('Digite a temperatura em Fahrenheit: ');
  terminal.prompt();

  for await (const line of terminal) {
    const { fahrenheit, error } = parseFahrenheit(line);
    if (!error) return fahrenheit;

    console.log(error);
    terminal.prompt();
  }

  return null;
}

async function main() {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });

  try {
    const fahrenheit = await askFahrenheit(terminal);

    if (fahrenheit === null) {
      console.error('\nNenhuma temperatura informada. Encerrando.');
      process.exitCode = 1;
      return;
    }

    const celsius = fahrenheitToCelsius(fahrenheit);
    console.log(`Temperatura em Celsius: ${formatNumber(celsius)} °C`);
  } finally {
    terminal.close();
  }
}

main();
