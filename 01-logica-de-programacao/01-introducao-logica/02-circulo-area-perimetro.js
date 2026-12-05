// Leia o raio de um círculo e calcule a área e o perímetro

import { createInterface } from 'node:readline/promises';

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askRadius(question) {
  while (true) {
    const answer = (await terminal.question(question)).trim().replace(',', '.');
    const radius = Number(answer);

    if (Number.isFinite(radius) && radius > 0) {
      return radius;
    }

    console.log('Valor inválido. Digite um número maior que zero.');
  }
}

function calculateArea(radius) {
  return Math.PI * radius ** 2;
}

function calculatePerimeter(radius) {
  return 2 * Math.PI * radius;
}

function formatNumber(number) {
  return number.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}

const radius = await askRadius('Informe o raio do círculo: ');
terminal.close();

console.log(`Área: ${formatNumber(calculateArea(radius))}`);
console.log(`Perímetro: ${formatNumber(calculatePerimeter(radius))}`);
