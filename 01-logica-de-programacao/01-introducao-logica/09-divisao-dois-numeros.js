// Construa um algoritmo para dividir dois números e imprimir o resultado

import { createInterface } from 'node:readline/promises';

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askNumber(question) {
  while (true) {
    const answer = (await terminal.question(question)).trim().replace(',', '.');
    const number = Number(answer);

    if (answer !== '' && Number.isFinite(number)) {
      return number;
    }

    console.log('Valor inválido. Digite um número.');
  }
}

async function askDivisor(question) {
  while (true) {
    const divisor = await askNumber(question);

    if (divisor !== 0) {
      return divisor;
    }

    console.log('Não é possível dividir por zero. Digite outro número.');
  }
}

function formatNumber(number) {
  return number.toLocaleString('pt-BR');
}

const dividend = await askNumber('Informe o número a ser dividido: ');
const divisor = await askDivisor('Informe por quanto dividir: ');
terminal.close();

const quotient = dividend / divisor;

console.log(`${formatNumber(dividend)} ÷ ${formatNumber(divisor)} = ${formatNumber(quotient)}`);
