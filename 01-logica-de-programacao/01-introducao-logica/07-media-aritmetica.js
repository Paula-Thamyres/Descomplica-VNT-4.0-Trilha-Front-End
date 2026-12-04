//Faça um programa que leia dois valores numéricos e calcule e exiba a sua média aritmética

// Faça um programa que leia dois valores numéricos, calcule e exiba a sua média aritmética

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

function calculateAverage(firstValue, secondValue) {
  return (firstValue + secondValue) / 2;
}

const firstValue = await askNumber('Informe o primeiro valor: ');
const secondValue = await askNumber('Informe o segundo valor: ');
terminal.close();

const average = calculateAverage(firstValue, secondValue);
console.log(`A média dos valores digitados é: ${average.toLocaleString('pt-BR')}`);
