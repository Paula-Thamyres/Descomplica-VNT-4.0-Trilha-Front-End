// Calcule o IMC (massa / altura²) de uma pessoa e informe a classificação

import { createInterface } from 'node:readline/promises';

const MAX_HEIGHT_IN_METERS = 3;
const CLASSIFICATIONS = [
  { limit: 16, label: 'Magreza grave' },
  { limit: 17, label: 'Magreza moderada' },
  { limit: 18.5, label: 'Magreza leve' },
  { limit: 25, label: 'Saudável' },
  { limit: 30, label: 'Sobrepeso' },
  { limit: 35, label: 'Obesidade Grau I' },
  { limit: 40, label: 'Obesidade Grau II (severa)' },
  { limit: Infinity, label: 'Obesidade Grau III (mórbida)' },
];

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askMeasure(question, errorMessage, max = Number.MAX_VALUE) {
  while (true) {
    const answer = (await terminal.question(question)).trim().replace(',', '.');
    const measure = Number(answer);

    if (measure > 0 && measure <= max) {
      return measure;
    }

    console.log(errorMessage);
  }
}

function calculateBmi(weight, height) {
  return weight / height ** 2;
}

function classifyBmi(bmi) {
  return CLASSIFICATIONS.find(({ limit }) => bmi < limit).label;
}

// Corta as casas extras em vez de arredondar, para 24,999 não aparecer como 25
function formatBmi(bmi) {
  return bmi.toLocaleString('pt-BR', { maximumFractionDigits: 2, roundingMode: 'trunc' });
}

const weight = await askMeasure(
  'Informe o peso em kg: ',
  'Peso inválido. Digite um número maior que zero, como 70,5.'
);
const height = await askMeasure(
  'Informe a altura em metros: ',
  'Altura inválida. Digite em metros, como 1,70.',
  MAX_HEIGHT_IN_METERS
);
terminal.close();

const bmi = calculateBmi(weight, height);

console.log(`IMC: ${formatBmi(bmi)}`);
console.log(`Classificação: ${classifyBmi(bmi)}`);
