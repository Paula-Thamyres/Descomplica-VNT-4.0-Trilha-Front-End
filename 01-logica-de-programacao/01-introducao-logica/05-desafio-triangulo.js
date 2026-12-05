// Leia três lados, diga se formam um triângulo e, se formarem, qual é o tipo

import { createInterface } from 'node:readline/promises';

const SIGNIFICANT_DIGITS = 15;

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askSide(question) {
  while (true) {
    const answer = (await terminal.question(question)).trim().replace(',', '.');
    const side = Number(answer);

    if (Number.isFinite(side) && side > 0) {
      return side;
    }

    console.log('Valor inválido. Digite um número maior que zero.');
  }
}

// Arredonda a soma para que 0,1 + 0,2 não seja considerado maior que 0,3
function isSumGreater(first, second, third) {
  return Number((first + second).toPrecision(SIGNIFICANT_DIGITS)) > third;
}

function isTriangle(a, b, c) {
  return isSumGreater(a, b, c) && isSumGreater(a, c, b) && isSumGreater(b, c, a);
}

function getTriangleType(a, b, c) {
  if (a === b && b === c) return 'equilátero';
  if (a === b || a === c || b === c) return 'isósceles';
  return 'escaleno';
}

const a = await askSide('Informe o lado a: ');
const b = await askSide('Informe o lado b: ');
const c = await askSide('Informe o lado c: ');
terminal.close();

console.log(
  isTriangle(a, b, c)
    ? `Os lados formam um triângulo ${getTriangleType(a, b, c)}.`
    : 'Os lados não formam um triângulo.'
);
