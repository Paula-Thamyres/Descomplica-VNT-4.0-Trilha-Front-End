// Leia o nome, o ano atual e o ano de nascimento e informe se a pessoa possui maioridade (18 anos)

import { createInterface } from 'node:readline/promises';

const MIN_YEAR = 1900;
const ADULT_AGE = 18;

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askName(question) {
  while (true) {
    const name = (await terminal.question(question)).trim();

    if (name !== '') {
      return name;
    }

    console.log('O nome não pode ficar vazio.');
  }
}

async function askYear(question, maxYear = Infinity) {
  while (true) {
    const year = Number((await terminal.question(question)).trim());

    if (Number.isInteger(year) && year >= MIN_YEAR && year <= maxYear) {
      return year;
    }

    const range = maxYear === Infinity ? `a partir de ${MIN_YEAR}` : `de ${MIN_YEAR} a ${maxYear}`;
    console.log(`Ano inválido. Digite um ano ${range}.`);
  }
}

console.log('Analisador de Idade!');

const name = await askName('Digite o nome: ');
const currentYear = await askYear('Digite o ano atual: ');
const birthYear = await askYear('Digite o ano de nascimento: ', currentYear);
terminal.close();

const age = currentYear - birthYear;

console.log(
  age >= ADULT_AGE
    ? `${name}, você tem ${age} anos e possui maioridade!`
    : `${name}, você tem ${age} anos e é menor de idade.`
);
