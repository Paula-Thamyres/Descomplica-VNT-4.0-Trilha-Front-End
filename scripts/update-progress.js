// Atualiza a seção de progresso do README de um módulo.
// Um exercício conta como concluído quando o arquivo dele existe na pasta da aula.
// Uso: node scripts/update-progress.js <pasta-do-modulo>

import { readFile, writeFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';

const CONFIG_FILE = 'exercicios.json';
const README_FILE = 'README.md';
const START_MARKER = '<!-- progresso:inicio -->';
const END_MARKER = '<!-- progresso:fim -->';
const BAR_FILLED = '▰';
const BAR_EMPTY = '▱';

const STATUS_BADGES = {
  done: '![concluído](https://img.shields.io/badge/conclu%C3%ADdo-4C1D95?style=flat-square)',
  inProgress: '![em andamento](https://img.shields.io/badge/em%20andamento-7C3AED?style=flat-square)',
  todo: '![a fazer](https://img.shields.io/badge/a%20fazer-4B5563?style=flat-square)',
};

const isFile = async (filePath) => {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
};

const hasFiles = async (folderPath) => {
  try {
    const entries = await readdir(folderPath, { withFileTypes: true });
    return entries.some((entry) => entry.isFile());
  } catch {
    return false;
  }
};

const progressBar = (done, total) =>
  BAR_FILLED.repeat(done) + BAR_EMPTY.repeat(total - done);

const statusBadge = (done, total) => {
  if (done === total) return STATUS_BADGES.done;
  if (done > 0) return STATUS_BADGES.inProgress;
  return STATUS_BADGES.todo;
};

const anchorFor = (title) =>
  title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\- ]/gu, '')
    .replaceAll(' ', '-');

async function readConfig(configPath) {
  let content;
  try {
    content = await readFile(configPath, 'utf8');
  } catch {
    throw new Error(`Não encontrei ${configPath}.`);
  }

  try {
    return JSON.parse(content);
  } catch (error) {
    throw new Error(`${configPath} não é um JSON válido: ${error.message}`);
  }
}

function validateConfig(config) {
  if (!Array.isArray(config.lessons) || config.lessons.length === 0) {
    throw new Error(`"lessons" precisa ser uma lista com pelo menos uma aula em ${CONFIG_FILE}.`);
  }

  for (const lesson of config.lessons) {
    if (!lesson.title || !lesson.folder || !Array.isArray(lesson.exercises)) {
      throw new Error(`Aula incompleta em ${CONFIG_FILE}: ${JSON.stringify(lesson)}`);
    }

    const files = lesson.exercises.map((exercise) => exercise.file);
    const duplicated = files.find((file, index) => files.indexOf(file) !== index);
    if (duplicated) {
      throw new Error(`Arquivo repetido na aula "${lesson.title}": ${duplicated}`);
    }

    for (const exercise of lesson.exercises) {
      if (!exercise.title || !exercise.file) {
        throw new Error(`Exercício incompleto na aula "${lesson.title}": ${JSON.stringify(exercise)}`);
      }
    }
  }
}

async function collectProgress(moduleDir, config) {
  const lessons = [];

  for (const lesson of config.lessons) {
    const exercises = [];
    for (const exercise of lesson.exercises) {
      const relativePath = `${lesson.folder}/${exercise.file}`;
      const done = await isFile(path.join(moduleDir, relativePath));
      exercises.push({ ...exercise, path: relativePath, done });
    }
    lessons.push({ ...lesson, exercises });
  }

  const finalProject = config.finalProject
    ? {
        ...config.finalProject,
        done: await hasFiles(path.join(moduleDir, config.finalProject.folder)),
      }
    : null;

  return { lessons, finalProject };
}

function renderProgress({ lessons, finalProject }) {
  const countDone = (exercises) => exercises.filter((exercise) => exercise.done).length;

  const totalExercises = lessons.reduce((sum, lesson) => sum + lesson.exercises.length, 0);
  const totalDone = lessons.reduce((sum, lesson) => sum + countDone(lesson.exercises), 0);

  const lines = [
    `**${totalDone} de ${totalExercises} exercícios concluídos**`,
    '',
    '| Aula | Progresso | Status |',
    '|------|-----------|--------|',
  ];

  for (const lesson of lessons) {
    const done = countDone(lesson.exercises);
    const total = lesson.exercises.length;
    lines.push(
      `| [${lesson.title}](#${anchorFor(lesson.title)}) | \`${progressBar(done, total)}\` ${done}/${total} | ${statusBadge(done, total)} |`
    );
  }

  if (finalProject) {
    const done = finalProject.done ? 1 : 0;
    lines.push(
      `| [${finalProject.title}](${finalProject.folder}/) | \`${progressBar(done, 1)}\` ${done}/1 | ${statusBadge(done, 1)} |`
    );
  }

  for (const lesson of lessons) {
    const done = countDone(lesson.exercises);
    lines.push(
      '',
      `### ${lesson.title}`,
      '',
      '<details open>',
      `<summary>Ver exercícios · ${done}/${lesson.exercises.length}</summary>`,
      ''
    );
    for (const exercise of lesson.exercises) {
      lines.push(
        exercise.done
          ? `- [x] [${exercise.title}](${exercise.path})`
          : `- [ ] ${exercise.title}`
      );
    }
    lines.push('', '</details>');
  }

  return lines.join('\n');
}

function replaceSection(readme, content) {
  const start = readme.indexOf(START_MARKER);
  const end = readme.indexOf(END_MARKER);

  if (start === -1 || end === -1 || end < start) {
    throw new Error(`Marcadores ${START_MARKER} e ${END_MARKER} não encontrados (ou fora de ordem) no README.`);
  }

  return `${readme.slice(0, start + START_MARKER.length)}\n${content}\n${readme.slice(end)}`;
}

async function main() {
  const moduleDir = process.argv[2];
  if (!moduleDir) {
    throw new Error('Informe a pasta do módulo. Exemplo: node scripts/update-progress.js 01-logica-de-programacao');
  }

  const config = await readConfig(path.join(moduleDir, CONFIG_FILE));
  validateConfig(config);

  const progress = await collectProgress(moduleDir, config);
  const readmePath = path.join(moduleDir, README_FILE);
  const readme = await readFile(readmePath, 'utf8');
  const updated = replaceSection(readme, renderProgress(progress));

  if (updated === readme) {
    console.log('Progresso já estava atualizado. Nada mudou.');
    return;
  }

  await writeFile(readmePath, updated);
  console.log(`Progresso atualizado em ${readmePath}.`);
}

main().catch((error) => {
  console.error(`Erro: ${error.message}`);
  process.exitCode = 1;
});
