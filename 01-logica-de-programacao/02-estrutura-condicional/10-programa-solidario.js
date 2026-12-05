// Programa Solidário: receba a opção de doação e agradeça, usando switch...case

import { createInterface } from 'node:readline/promises';

const SMALL_DONATION = 10;
const MEDIUM_DONATION = 25;
const LARGE_DONATION = 50;
const VALID_OPTIONS = ['1', '2', '3', '4', '5'];
const MENU = `Programa Solidário
[1] Doar R$ ${SMALL_DONATION}
[2] Doar R$ ${MEDIUM_DONATION}
[3] Doar R$ ${LARGE_DONATION}
[4] Doar outro valor
[5] Cancelar`;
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

async function askOption(question) {
  while (true) {
    const option = (await terminal.question(question)).trim();

    if (VALID_OPTIONS.includes(option)) {
      return option;
    }

    console.log('Opção inválida. Digite um número de 1 a 5.');
  }
}

async function getDonation(option) {
  switch (option) {
    case '1':
      return SMALL_DONATION;
    case '2':
      return MEDIUM_DONATION;
    case '3':
      return LARGE_DONATION;
    case '4':
      return askAmount('Informe o valor da doação: R$ ');
    default:
      return null;
  }
}

console.log(MENU);

const option = await askOption('Escolha uma opção: ');
const donation = await getDonation(option);
terminal.close();

if (donation === null) {
  console.log('Doação cancelada.');
} else {
  const value = donation.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  console.log(`Obrigado pela sua doação de ${value}!`);
}
