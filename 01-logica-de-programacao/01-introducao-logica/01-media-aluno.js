// Leia o nome de um aluno e as notas de suas três provas. Calcule e exiba a média com o nome do aluno

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const MIN_GRADE = 0;
const MAX_GRADE = 10;
const LOCALE = 'pt-BR';
const DECIMAL_PLACES = 2;

const calculateAverage = (grades) =>
  grades.reduce((sum, grade) => sum + grade, 0) / grades.length;

const isValidGrade = (grade) =>
  Number.isFinite(grade) && grade >= MIN_GRADE && grade <= MAX_GRADE;

const formatAverage = (average) =>
  average.toLocaleString(LOCALE, {
    minimumFractionDigits: DECIMAL_PLACES,
    maximumFractionDigits: DECIMAL_PLACES,
  });

async function askStudentName(rl) {
  while (true) {
    const studentName = (await rl.question('Informe o nome do aluno: ')).trim();

    if (studentName !== '') return studentName;

    console.log('O nome não pode ficar vazio.');
  }
}

async function askGrade(rl, position) {
  while (true) {
    const answer = (await rl.question(`Informe a ${position} nota: `))
      .trim()
      .replace(',', '.');
    const grade = answer === '' ? NaN : Number(answer);

    if (isValidGrade(grade)) return grade;

    console.log(
      `Nota inválida. Digite um número de ${MIN_GRADE} a ${MAX_GRADE}.`
    );
  }
}

const rl = readline.createInterface({ input, output });

try {
  const studentName = await askStudentName(rl);

  const grades = [];
  for (const position of ['primeira', 'segunda', 'terceira']) {
    grades.push(await askGrade(rl, position));
  }

  const average = calculateAverage(grades);

  console.log(`A média de ${studentName} é: ${formatAverage(average)}`);
} finally {
  rl.close();
}
