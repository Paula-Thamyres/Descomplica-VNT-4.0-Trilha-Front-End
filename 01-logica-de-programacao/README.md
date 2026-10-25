# Módulo 01 · Lógica de Programação para Web

<div align="center">

![Descomplica VNT 4.0](https://img.shields.io/badge/Descomplica-VNT%204.0-6C3CE9?style=for-the-badge&logo=readthedocs&logoColor=white)
![Módulo 01](https://img.shields.io/badge/Módulo-01%20·%20Lógica-2563EB?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

**Variáveis • Condicionais • Repetição • Funções • Arrays • Ordenação**

</div>

<p align="center">
  <img src="https://skillicons.dev/icons?i=js,nodejs,git,github,vscode&theme=dark" alt="Tecnologias usadas no módulo" />
</p>

---

## Sobre

Aqui estão os exercícios do curso de lógica, refeitos com JavaScript moderno.

Primeiro resolvo o que foi pedido. Depois me pergunto o que pode quebrar a lógica: entrada vazia, texto no lugar de número, valor fora da faixa, divisão por zero. E trato esses casos no código. Cada exercício mostra, na tabela, os casos que foram tratados.

---

## Índice

- [Trilha do módulo](#trilha-do-módulo)
- [Como rodar](#como-rodar)
- [Exercícios](#exercícios)
- [Projeto final](#projeto-final)
- [Organização da pasta](#organização-da-pasta)

---

## Trilha do módulo

```mermaid
flowchart LR
    A["Introdução"] --> B["Condicionais"]
    B --> C["Repetição"]
    C --> D["Funções"]
    D --> E["Arrays"]
    E --> F["Menor valor"]
    F --> G["Ordenação"]
    G --> H["Projeto final"]

    style A fill:#6C3CE9,color:#fff
    style B fill:#6C3CE9,color:#fff
    style C fill:#2563EB,color:#fff
    style D fill:#2563EB,color:#fff
    style E fill:#F7DF1E,color:#000
    style F fill:#F7DF1E,color:#000
    style G fill:#F7DF1E,color:#000
    style H fill:#10B981,color:#fff
```

---

## Como rodar

A partir da raiz do repositório, com **Node.js 20 ou superior**:

```bash
node 01-logica-de-programacao/01-introducao-logica/01-media-aluno.js
```

Troque o caminho pelo exercício que quiser rodar.

---

## Exercícios

<details>
<summary><strong>01 · Introdução à Lógica de Programação</strong></summary>

<br>

![entrada e saída](https://img.shields.io/badge/entrada%20e%20sa%C3%ADda-6C3CE9?style=flat-square)
![variáveis](https://img.shields.io/badge/vari%C3%A1veis-6C3CE9?style=flat-square)
![operadores](https://img.shields.io/badge/operadores-6C3CE9?style=flat-square)
![conversão de tipos](https://img.shields.io/badge/convers%C3%A3o%20de%20tipos-6C3CE9?style=flat-square)

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Média de três notas com o nome do aluno](01-introducao-logica/01-media-aluno.js) | Entrada vazia, texto, nota fora de 0 a 10, vírgula decimal |
| 02 | [Área e perímetro do círculo](01-introducao-logica/02-circulo-area-perimetro.js) | Raio zero ou negativo, texto |
| 03 | [Fahrenheit para Celsius](01-introducao-logica/03-fahrenheit-celsius.js) | Texto, vírgula decimal, temperatura abaixo do zero absoluto (−459,67 °F) |
| 04 | [Comparações entre três valores](01-introducao-logica/04-comparacao-valores.js) | Entrada vazia, texto |
| Desafio | [Triângulo: existe? Qual o tipo?](01-introducao-logica/desafio-triangulo.js) | Lados zero ou negativos, lados que não formam triângulo |

</details>

<details>
<summary><strong>02 · Estrutura Condicional</strong></summary>

<br>

![if / else](https://img.shields.io/badge/if%20%2F%20else-6C3CE9?style=flat-square)
![else if](https://img.shields.io/badge/else%20if-6C3CE9?style=flat-square)
![switch](https://img.shields.io/badge/switch-6C3CE9?style=flat-square)
![operadores lógicos](https://img.shields.io/badge/operadores%20l%C3%B3gicos-6C3CE9?style=flat-square)

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Par ou ímpar para números positivos](02-estrutura-condicional/01-par-ou-impar.js) | Número decimal, zero (não é positivo nem negativo) |
| 02 | [Aprovação de financiamento](02-estrutura-condicional/02-financiamento.js) | Salário ou financiamento zero ou negativo |
| 03 | [Situação do aluno](02-estrutura-condicional/03-situacao-aluno.js) | Nota fora de 0 a 10, médias exatamente 5 e 7 |
| 04 | [Programa Solidário](02-estrutura-condicional/04-programa-solidario.js) | Opção inválida, valor livre zero ou negativo |
| 05 | [Cálculo do IMC](02-estrutura-condicional/05-imc.js) | Peso ou altura zero ou negativos, altura digitada em centímetros |
| Desafio | [Três valores em ordens diferentes](02-estrutura-condicional/desafio-ordenacao-tres-valores.js) | Opção inválida, valores repetidos |

</details>

<details>
<summary><strong>03 · Estrutura de Repetição</strong></summary>

<br>

![while](https://img.shields.io/badge/while-2563EB?style=flat-square)
![do...while](https://img.shields.io/badge/do...while-2563EB?style=flat-square)
![for](https://img.shields.io/badge/for-2563EB?style=flat-square)
![contadores e acumuladores](https://img.shields.io/badge/contadores%20e%20acumuladores-2563EB?style=fl
