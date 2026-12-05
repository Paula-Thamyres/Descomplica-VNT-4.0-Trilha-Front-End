// Leia um número inteiro: se for positivo, diga se é par ou ímpar; senão, avise que não é positivo

import { createInterface } from 'node:readline/promises';

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askInteger(question) {
  while (true) {
    const answer = (await terminal.question(question)).trim();
    const number = Number(answer);

    if (answer !== '' && Number.isSafeInteger(number)) {
      return number;
    }

    console.log('Valor inválido. Digite um número inteiro.');
  }
}

function describeNumber(number) {
  if (number <= 0) return 'Este número não é positivo.';

  return `O número ${number} é ${number % 2 === 0 ? 'par' : 'ímpar'}.`;
}

const number = await askInteger('Informe um número inteiro: ');
terminal.close();

console.log(describeNumber(number));
