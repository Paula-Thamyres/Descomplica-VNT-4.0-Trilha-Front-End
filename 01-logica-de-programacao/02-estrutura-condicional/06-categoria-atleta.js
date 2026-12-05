// Leia o nome e a idade de um atleta e informe a categoria dele no clube

import { createInterface } from 'node:readline/promises';

const CATEGORIES = [
  { name: 'Infantil', minAge: 5, maxAge: 10 },
  { name: 'Juvenil', minAge: 11, maxAge: 15 },
  { name: 'Junior', minAge: 16, maxAge: 20 },
  { name: 'Profissional', minAge: 21, maxAge: 25 },
];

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

async function askAge(question) {
  while (true) {
    const age = Number((await terminal.question(question)).trim());

    if (Number.isInteger(age) && age > 0) {
      return age;
    }

    console.log('Idade inválida. Digite um número inteiro maior que zero.');
  }
}

function findCategory(age) {
  return CATEGORIES.find(({ minAge, maxAge }) => age >= minAge && age <= maxAge);
}

const name = await askName('Informe o nome do atleta: ');
const age = await askAge('Informe a idade: ');
terminal.close();

const category = findCategory(age);

console.log(
  category
    ? `${name} está na categoria ${category.name}.`
    : `${name} não se encaixa em nenhuma categoria do clube.`
);
