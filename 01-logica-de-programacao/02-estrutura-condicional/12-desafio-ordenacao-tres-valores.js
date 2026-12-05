// Leia I, n1, n2 e n3. Conforme I: 1 ordem crescente, 2 decrescente, 3 maior valor no meio

import { createInterface } from 'node:readline/promises';

const ASCENDING = 1;
const DESCENDING = 2;
const LARGEST_IN_MIDDLE = 3;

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

async function askPositiveInteger(question) {
  while (true) {
    const number = await askNumber(question);

    if (Number.isInteger(number) && number > 0) {
      return number;
    }

    console.log('Digite um número inteiro e positivo.');
  }
}

function arrangeValues(option, values) {
  const [smallest, middle, largest] = values.toSorted((first, second) => first - second);

  switch (option) {
    case ASCENDING:
      return [smallest, middle, largest];
    case DESCENDING:
      return [largest, middle, smallest];
    case LARGEST_IN_MIDDLE:
      return [smallest, largest, middle];
    default:
      return null;
  }
}

function formatValues(values) {
  return values.map((value) => value.toLocaleString('pt-BR')).join(' | ');
}

const option = await askPositiveInteger('Informe o valor de I: ');
const values = [];
for (const name of ['n1', 'n2', 'n3']) {
  values.push(await askNumber(`Informe o valor de ${name}: `));
}
terminal.close();

const arranged = arrangeValues(option, values);

console.log(`Valores lidos: I = ${option} e ${formatValues(values)}`);
console.log(
  arranged
    ? `Resultado: ${formatValues(arranged)}`
    : `Não há ordenação para I = ${option}. Use 1, 2 ou 3.`
);
