// Lê o raio de um círculo e calcula a área (π·r²) e o perímetro (2·π·r).
// Uso: node 02-circulo-area-perimetro.js

import { createInterface } from 'node:readline';

const LOCALE = 'pt-BR';
const DECIMAL_PLACES = 2;
const NUMBER_FORMAT = /^(\d+([.,]\d*)?|[.,]\d+)$/;

// Acima desse valor, a área passa de trilhões e deixa de ser legível na saída.
const MAX_RADIUS = 1_000_000;

function formatNumber(value) {
  return value.toLocaleString(LOCALE, {
    minimumFractionDigits: DECIMAL_PLACES,
    maximumFractionDigits: DECIMAL_PLACES,
  });
}

function parseRadius(text) {
  const value = text.trim();

  if (value === '') return { error: 'Digite um valor para o raio.' };
  if (value.startsWith('-')) return { error: 'O raio não pode ser negativo.' };
  if (!NUMBER_FORMAT.test(value)) {
    return { error: `"${value}" não é um número válido. Use, por exemplo, 5 ou 2,5.` };
  }

  const radius = Number(value.replace(',', '.'));

  if (radius === 0) return { error: 'O raio precisa ser maior que zero.' };
  if (radius > MAX_RADIUS) {
    return { error: `O raio pode ser no máximo ${MAX_RADIUS.toLocaleString(LOCALE)}.` };
  }

  return { radius };
}

function calculateArea(radius) {
  return Math.PI * radius ** 2;
}

function calculatePerimeter(radius) {
  return 2 * Math.PI * radius;
}

async function askRadius(terminal) {
  terminal.setPrompt('Digite o raio do círculo: ');
  terminal.prompt();

  for await (const line of terminal) {
    const { radius, error } = parseRadius(line);
    if (!error) return radius;

    console.log(error);
    terminal.prompt();
  }

  return null;
}

async function main() {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });

  try {
    const radius = await askRadius(terminal);

    if (radius === null) {
      console.error('\nNenhum raio informado. Encerrando.');
      process.exitCode = 1;
      return;
    }

    console.log(`Área: ${formatNumber(calculateArea(radius))}`);
    console.log(`Perímetro: ${formatNumber(calculatePerimeter(radius))}`);
  } finally {
    terminal.close();
  }
}

main();
