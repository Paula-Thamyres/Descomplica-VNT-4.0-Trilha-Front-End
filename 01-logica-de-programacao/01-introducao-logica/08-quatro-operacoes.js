// Leia dois números, calcule soma, subtração, multiplicação e divisão, e imprima os dados e os resultados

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

function formatNumber(number) {
  return number.toLocaleString('pt-BR');
}

const firstNumber = await askNumber('Informe o primeiro número: ');
const secondNumber = await askNumber('Informe o segundo número: ');
terminal.close();

const sum = firstNumber + secondNumber;
const difference = firstNumber - secondNumber;
const product = firstNumber * secondNumber;
const quotient = secondNumber === 0 ? null : firstNumber / secondNumber;

const quotientText = quotient === null ? 'não existe divisão por zero' : formatNumber(quotient);

console.log(`Números informados: ${formatNumber(firstNumber)} e ${formatNumber(secondNumber)}
Soma: ${formatNumber(sum)}
Subtração: ${formatNumber(difference)}
Multiplicação: ${formatNumber(product)}
Divisão: ${quotientText}`);
