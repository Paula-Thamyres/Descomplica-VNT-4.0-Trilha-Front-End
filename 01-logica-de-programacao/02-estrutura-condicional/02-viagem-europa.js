// Leia o saldo juntado e anuncie a viagem para a Europa quando ele for de pelo menos R$ 10.000

import { createInterface } from 'node:readline/promises';

const TRIP_GOAL = 10000;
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

async function askBalance(question) {
  while (true) {
    const balance = parseMoney((await terminal.question(question)).trim());

    if (balance !== null) {
      return balance;
    }

    console.log('Valor inválido. Digite, por exemplo, 8500 ou 10.000,50.');
  }
}

const balance = await askBalance('Informe o saldo juntado: R$ ');
terminal.close();

console.log(
  balance >= TRIP_GOAL
    ? 'Parabéns! Sua viagem para a Europa chegou!'
    : 'Ainda não chegou a hora da viagem. Continue juntando!'
);
