// Leia o raio de um círculo, que deve ser positivo, e calcule a área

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

const radius = await askRadius('Informe o raio do círculo: ');
terminal.close();

const area = calculateArea(radius);
console.log(`A área do círculo é: ${area.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}`);
