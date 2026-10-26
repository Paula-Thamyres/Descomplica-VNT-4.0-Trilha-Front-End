// Lê três valores (a, b e c) e indica se a = b, a > b, a >= b, c < b e c != b.
// Uso: node 04-comparacao-valores.js

import { createInterface } from 'node:readline';

const NUMBER_FORMAT = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/;

// O Number do JavaScript só guarda com exatidão números de até 15 dígitos.
// Acima disso, dois valores diferentes podem ser comparados como iguais.
const MAX_DIGITS = 15;

const VARIABLE_NAMES = ['a', 'b', 'c'];

const OPERATORS = {
  '=': (left, right) => left === right,
  '>': (left, right) => left > right,
  '>=': (left, right) => left >= right,
  '<': (left, right) => left < right,
  '!=': (left, right) => left !== right,
};

const CHECKS = [
  ['a', '=', 'b'],
  ['a', '>', 'b'],
  ['a', '>=', 'b'],
  ['c', '<', 'b'],
  ['c', '!=', 'b'],
];

function parseNumber(text) {
  const value = text.trim();

  if (value === '') return { error: 'Digite um valor.' };
  if (!NUMBER_FORMAT.test(value)) {
    return { error: `"${value}" não é um número válido. Use, por exemplo, 7, -3 ou 2,5.` };
  }

  const digitCount = value.replace(/\D/g, '').length;
  if (digitCount > MAX_DIGITS) return { error: `Use no máximo ${MAX_DIGITS} dígitos.` };

  return { number: Number(value.replace(',', '.')) };
}

function describeCheck([leftName, symbol, rightName], values) {
  const isTrue = OPERATORS[symbol](values[leftName], values[rightName]);
  return `${leftName} ${symbol} ${rightName}: ${isTrue ? 'verdadeiro' : 'falso'}`;
}

async function askNumber(terminal, lines, name) {
  terminal.setPrompt(`Digite o valor de ${name}: `);
  terminal.prompt();

  for (let line = await lines.next(); !line.done; line = await lines.next()) {
    const { number, error } = parseNumber(line.value);
    if (!error) return number;

    console.log(error);
    terminal.prompt();
  }

  return null;
}

async function main() {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const lines = terminal[Symbol.asyncIterator]();

  try {
    const values = {};

    for (const name of VARIABLE_NAMES) {
      const number = await askNumber(terminal, lines, name);

      if (number === null) {
        console.error('\nA entrada terminou antes dos três valores. Encerrando.');
        process.exitCode = 1;
        return;
      }

      values[name] = number;
    }

    console.log('');
    for (const check of CHECKS) console.log(describeCheck(check, values));
  } finally {
    terminal.close();
  }
}

main();


