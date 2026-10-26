// Lê três lados e diz se formam um triângulo: (a + b) > c, (a + c) > b e (b + c) > a.
// Se formarem, classifica em equilátero, isósceles ou escaleno.
// Uso: node 05-desafio-triangulo.js

import { createInterface } from 'node:readline';

const LOCALE = 'pt-BR';
const NUMBER_FORMAT = /^(\d+([.,]\d*)?|[.,]\d+)$/;

// As contas são feitas com inteiros (lado × 1000) para não haver erro de arredondamento:
// em JavaScript, 0.1 + 0.2 > 0.3 dá true, e 0,1, 0,2 e 0,3 seriam aceitos como triângulo.
const MAX_DECIMAL_PLACES = 3;
const SCALE = 10 ** MAX_DECIMAL_PLACES;
const MAX_SIDE = 1_000_000;

const SIDE_NAMES = ['a', 'b', 'c'];

// Em cada regra, a soma dos dois primeiros lados precisa ser maior que o terceiro.
const TRIANGLE_RULES = [
  ['a', 'b', 'c'],
  ['a', 'c', 'b'],
  ['b', 'c', 'a'],
];

// Quantidade de medidas diferentes entre os três lados → tipo do triângulo.
const TYPE_BY_DISTINCT_SIDES = { 1: 'equilátero', 2: 'isósceles', 3: 'escaleno' };

function formatSide(units) {
  return (units / SCALE).toLocaleString(LOCALE, { maximumFractionDigits: MAX_DECIMAL_PLACES });
}

function parseSide(text) {
  const value = text.trim();

  if (value === '') return { error: 'Digite a medida do lado.' };
  if (value.startsWith('-')) return { error: 'O lado não pode ser negativo.' };
  if (!NUMBER_FORMAT.test(value)) {
    return { error: `"${value}" não é um número válido. Use, por exemplo, 3 ou 2,5.` };
  }

  const decimals = value.split(/[.,]/)[1] ?? '';
  if (decimals.length > MAX_DECIMAL_PLACES) {
    return { error: `Use no máximo ${MAX_DECIMAL_PLACES} casas decimais.` };
  }

  const side = Number(value.replace(',', '.'));

  if (side === 0) return { error: 'O lado precisa ser maior que zero.' };
  if (side > MAX_SIDE) {
    return { error: `O lado pode ser no máximo ${MAX_SIDE.toLocaleString(LOCALE)}.` };
  }

  return { units: Math.round(side * SCALE) };
}

function findBrokenRule(sides) {
  return TRIANGLE_RULES.find(([first, second, third]) => sides[first] + sides[second] <= sides[third]);
}

function classifyTriangle(sides) {
  const distinctSides = new Set(Object.values(sides)).size;
  return TYPE_BY_DISTINCT_SIDES[distinctSides];
}

function describeResult(sides) {
  const brokenRule = findBrokenRule(sides);

  if (brokenRule) {
    const [first, second, third] = brokenRule;
    const [firstValue, secondValue, thirdValue] = brokenRule.map((name) => formatSide(sides[name]));

    return (
      `Não formam um triângulo, porque ${first} + ${second} não é maior que ${third} ` +
      `(${firstValue} + ${secondValue} ≤ ${thirdValue}).`
    );
  }

  return `Formam um triângulo ${classifyTriangle(sides)}.`;
}

async function askSide(terminal, lines, name) {
  terminal.setPrompt(`Digite o lado ${name}: `);
  terminal.prompt();

  for (let line = await lines.next(); !line.done; line = await lines.next()) {
    const { units, error } = parseSide(line.value);
    if (!error) return units;

    console.log(error);
    terminal.prompt();
  }

  return null;
}

async function main() {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const lines = terminal[Symbol.asyncIterator]();

  try {
    const sides = {};

    for (const name of SIDE_NAMES) {
      const units = await askSide(terminal, lines, name);

      if (units === null) {
        console.error('\nA entrada terminou antes dos três lados. Encerrando.');
        process.exitCode = 1;
        return;
      }

      sides[name] = units;
    }

    console.log(`\n${describeResult(sides)}`);
  } finally {
    terminal.close();
  }
}

main();
