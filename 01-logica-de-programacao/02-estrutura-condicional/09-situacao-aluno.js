// Calcule a média de três notas de um aluno e informe se ele foi aprovado, ficou de recuperação ou reprovou

import { createInterface } from 'node:readline/promises';

const MIN_GRADE = 0;
const MAX_GRADE = 10;
const PASSING_AVERAGE = 7;
const RECOVERY_AVERAGE = 5;
const SIGNIFICANT_DIGITS = 12;

const terminal = createInterface({ input: process.stdin, output: process.stdout });

async function askGrade(question) {
  while (true) {
    const answer = (await terminal.question(question)).trim().replace(',', '.');
    const grade = Number(answer);

    if (answer !== '' && grade >= MIN_GRADE && grade <= MAX_GRADE) {
      return grade;
    }

    console.log(`Nota inválida. Digite um número de ${MIN_GRADE} a ${MAX_GRADE}.`);
  }
}

// O arredondamento evita que uma média exata vire 6,999999... por causa dos decimais
function calculateAverage(grades) {
  const sum = grades.reduce((total, grade) => total + grade, 0);
  return Number((sum / grades.length).toPrecision(SIGNIFICANT_DIGITS));
}

function getStatus(average) {
  if (average >= PASSING_AVERAGE) return 'Aprovado';
  if (average >= RECOVERY_AVERAGE) return 'Recuperação';
  return 'Reprovado. Será preciso repetir o semestre';
}

// Corta as casas extras em vez de arredondar, para 6,996 não aparecer como 7
function formatAverage(average) {
  return average.toLocaleString('pt-BR', { maximumFractionDigits: 2, roundingMode: 'trunc' });
}

const grades = [];
for (const position of ['primeira', 'segunda', 'terceira']) {
  grades.push(await askGrade(`Informe a ${position} nota: `));
}
terminal.close();

const average = calculateAverage(grades);

console.log(`Média: ${formatAverage(average)}`);
console.log(`Situação: ${getStatus(average)}.`);
