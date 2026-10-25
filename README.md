# Trilha Lógica de Programação para Web

<div align="center">

![Descomplica VNT 4.0](https://img.shields.io/badge/Descomplica-VNT%204.0-D946EF?style=for-the-badge&labelColor=A855F7&logo=readthedocs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-F472B6?style=for-the-badge&labelColor=A855F7&logo=nodedotjs&logoColor=white)

**Lógica • Web • JavaScript**

</div>

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,nodejs,git,github,vscode&theme=dark" alt="Tecnologias usadas na trilha" />
</p>

---

## Sobre

Este repositório reúne os exercícios e projetos que desenvolvo na trilha de Front-End do programa **Descomplica VNT 4.0**, passando por lógica de programação, fundamentos da Web e JavaScript.

Cada exercício é resolvido e depois refeito numa versão melhorada, com JavaScript moderno. Antes de considerar um exercício pronto, eu me pergunto o que pode quebrar a lógica: entrada vazia, texto no lugar de número, valor fora da faixa, divisão por zero. E trato esses casos no código.

A ideia não é transformar exercícios introdutórios em projetos complexos, e sim aproveitar cada um para praticar além do que foi pedido e registrar a minha evolução ao longo da trilha.

---

## Índice

- [Estrutura da trilha](#estrutura-da-trilha)
- [Como rodar](#como-rodar)
- [Como trabalho cada exercício](#como-trabalho-cada-exercício)
- [Padrões de código](#padrões-de-código)
- [Organização do repositório](#organização-do-repositório)

---

## Estrutura da trilha

<p align="center">
  <img src="https://img.shields.io/badge/L%C3%B3gica%20de%20Programa%C3%A7%C3%A3o-A855F7?style=for-the-badge" alt="Lógica de Programação" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/Introdu%C3%A7%C3%A3o%20%C3%A0%20Web-C084FC?style=for-the-badge" alt="Introdução à Web" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/JavaScript-D946EF?style=for-the-badge" alt="JavaScript" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/Pr%C3%B3ximos%20desafios-F472B6?style=for-the-badge" alt="Próximos desafios" />
</p>

| Módulo | Conteúdo | Status |
|--------|----------|--------|
| [01 · Lógica de Programação para Web](01-logica-de-programacao/) | Variáveis, condicionais, repetição, funções, arrays, busca e ordenação | Em andamento |
| 02 · Introdução à Web | Estrutura de páginas e fundamentos da Web | Em breve |
| 03 · JavaScript | Interatividade e desenvolvimento Web | Em breve |

---

## Como rodar

Os exercícios rodam no terminal com **Node.js 20 ou superior** e usam apenas módulos nativos, então não há nada para instalar.

Confira a versão do Node:

```bash
node -v
```

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/Paula-Thamyres/Descomplica-VNT-4.0-Trilha-Front-End.git
cd Descomplica-VNT-4.0-Trilha-Front-End
```

Rode qualquer exercício informando o caminho do arquivo:

```bash
node 01-logica-de-programacao/01-introducao-logica/01-media-aluno.js
```

A lista completa de exercícios de cada módulo está no README da pasta do módulo.

---

## Como trabalho cada exercício

<p align="center">
  <img src="https://img.shields.io/badge/Aula-A855F7?style=for-the-badge" alt="Aula" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/Exerc%C3%ADcio-A855F7?style=for-the-badge" alt="Exercício" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/Resolu%C3%A7%C3%A3o-A855F7?style=for-the-badge" alt="Resolução" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/O%20que%20quebra%3F-F472B6?style=for-the-badge" alt="O que quebra?" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/Vers%C3%A3o%20melhorada-D946EF?style=for-the-badge" alt="Versão melhorada" />
  &nbsp;→&nbsp;
  <img src="https://img.shields.io/badge/Aprendizado-EC4899?style=for-the-badge" alt="Aprendizado" />
</p>

Depois de resolver o que foi pedido, testo o código com entradas que deveriam dar errado e ajusto até ele se comportar bem em todas elas. Só depois disso o exercício entra no repositório.

---

## Padrões de código

- ES Modules (`import`) e `async/await`
- `const` por padrão, `let` só quando o valor muda
- Regras em constantes com nome (`MIN_GRADE`, `MAX_GRADE`), sem números soltos no código
- Cálculos em funções puras, separados da leitura e da escrita no terminal
- Validação de toda entrada do usuário, pedindo de novo quando o valor é inválido
- Nomes de variáveis e funções em inglês, mensagens para o usuário em português
- Commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português
- Progresso dos módulos atualizado automaticamente por um GitHub Action

---

## Organização do repositório

```text
Descomplica-VNT-4.0-Trilha-Front-End/
├── .github/workflows/        (automação do progresso)
├── 01-logica-de-programacao/
│   ├── 01-introducao-logica/
│   ├── 02-estrutura-condicional/
│   ├── 03-estrutura-repeticao/
│   ├── 04-funcoes/
│   ├── 05-arrays/
│   ├── 06-menor-valor/
│   ├── 07-ordenacao/
│   ├── 08-projeto-final/
│   ├── exercicios.json
│   └── README.md
├── 02-introducao-web/        (em breve)
├── 03-javascript/            (em breve)
├── scripts/                  (script do progresso)
├── package.json
└── README.md
```

---

<div align="center">

Desenvolvido por **Paula Femina** · [GitHub](https://github.com/Paula-Thamyres)

</div>
