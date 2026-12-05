// Aprove o financiamento quando ele for de até 5 vezes o salário e agradeça a consulta

import { createInterface } from 'node:readline/promises';

const MAX_SALARY_MULTIPLE = 5;
// Ponto seguido de três dígitos é milhar (10.000); de um ou dois, é decimal (10.50)
const THOUSANDS_FORMAT = /^\d{1,3}(\.\d{3})+(,\d{1,2})?$/;
const SIMPLE_FORMAT = /^\d+([.,]\d{1,2})?$/;

const terminal = createInterface({ input: process.stdin, output: process.stdout });

function parseMoney(text) {
  if (THOUSANDS_FORMAT.test(text)) {
    return Number(text.replaceAll('.', '').replace(',', '.'));
  }

  return SIMPLE_FORMAT.test(text) ? Number(text.replace(',', '.')) : null;
}

async function askAmount(question) {
  while (true) {
    const amount = parseMoney((await terminal.question(question)).trim());

    if (amount !== null && amount > 0) {
      return amount;
    }

    console.log('Valor inválido. Digite um valor maior que zero, como 2500 ou 2.500,50.');
  }
}

function evaluateLoan(salary, loanAmount) {
  return loanAmount <= salary * MAX_SALARY_MULTIPLE
    ? 'Financiamento Concedido'
    : 'Financiamento Negado';
}

const salary = await askAmount('Informe o salário: R$ ');
const loanAmount = await askAmount('Informe o valor do financiamento: R$ ');
terminal.close();

console.log(evaluateLoan(salary, loanAmount));
console.log('Obrigado por nos consultar.');
