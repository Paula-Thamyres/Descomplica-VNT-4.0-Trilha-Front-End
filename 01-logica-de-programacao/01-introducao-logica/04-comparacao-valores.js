// Leia três valores (a, b e c) e indique se a = b, a > b, a >= b, c < b e c != b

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

function toText(isTrue) {
  return isTrue ? 'verdadeiro' : 'falso';
}

const a = await askNumber('Informe o valor de a: ');
const b = await askNumber('Informe o valor de b: ');
const c = await askNumber('Informe o valor de c: ');
terminal.close();

console.log(`a = b: ${toText(a === b)}
a > b: ${toText(a > b)}
a >= b: ${toText(a >= b)}
c < b: ${toText(c < b)}
c != b: ${toText(c !== b)}`);
