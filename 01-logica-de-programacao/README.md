<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:4C1D95,100:A78BFA&height=190&section=header&text=L%C3%B3gica%20de%20Programa%C3%A7%C3%A3o&fontSize=40&fontColor=ffffff&fontAlignY=36&desc=Descomplica%20VNT%204.0%20%C2%B7%20M%C3%B3dulo%2001&descSize=18&descAlignY=56" alt="Lógica de Programação · Descomplica VNT 4.0" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Descomplica-VNT%204.0-4C1D95?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Descomplica VNT 4.0" />
  <img src="https://img.shields.io/badge/JavaScript-ES%20Modules-6D28D9?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Node.js-20%2B-7C3AED?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 20+" />
  <img src="https://img.shields.io/badge/exerc%C3%ADcios-34-8B5CF6?style=for-the-badge" alt="34 exercícios" />
</p>

## Sobre o módulo

Exercícios do curso de lógica refeitos com JavaScript moderno. Primeiro resolvo o que foi pedido. Depois me pergunto o que pode quebrar a lógica (entrada vazia, texto no lugar de número, valor fora da faixa, divisão por zero) e trato esses casos no código.

Cada exercício mostra, na tabela, os casos que foram tratados.

## Como rodar

A partir da raiz do repositório, com Node.js 20 ou superior:

```bash
node 01-logica-de-programacao/01-introducao-logica/01-media-aluno.js
```

## Exercícios

<details>
<summary><strong>01 · Introdução à Lógica de Programação</strong></summary>

<br>

![entrada e saída](https://img.shields.io/badge/entrada%20e%20sa%C3%ADda-7C3AED?style=flat-square)
![variáveis](https://img.shields.io/badge/vari%C3%A1veis-7C3AED?style=flat-square)
![operadores](https://img.shields.io/badge/operadores-7C3AED?style=flat-square)
![conversão de tipos](https://img.shields.io/badge/convers%C3%A3o%20de%20tipos-7C3AED?style=flat-square)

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

![if / else](https://img.shields.io/badge/if%20%2F%20else-7C3AED?style=flat-square)
![else if](https://img.shields.io/badge/else%20if-7C3AED?style=flat-square)
![switch](https://img.shields.io/badge/switch-7C3AED?style=flat-square)
![operadores lógicos](https://img.shields.io/badge/operadores%20l%C3%B3gicos-7C3AED?style=flat-square)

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

![while](https://img.shields.io/badge/while-7C3AED?style=flat-square)
![do...while](https://img.shields.io/badge/do...while-7C3AED?style=flat-square)
![for](https://img.shields.io/badge/for-7C3AED?style=flat-square)
![contadores e acumuladores](https://img.shields.io/badge/contadores%20e%20acumuladores-7C3AED?style=flat-square)

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Número primo](03-estrutura-repeticao/01-numero-primo.js) | 0, 1, negativos e decimais |
| 02 | [Senha até acertar](03-estrutura-repeticao/02-validacao-senha.js) | Espaços antes ou depois da senha |
| 03 | [Quadrante de vários pontos](03-estrutura-repeticao/03-quadrantes.js) | Texto, ponto sobre um dos eixos |
| 04 | [Pesquisa de produtos](03-estrutura-repeticao/04-pesquisa-produtos.js) | Código inválido, pesquisa encerrada sem nenhuma compra |
| 05 | [Evolução do salário de 2018 a 2023](03-estrutura-repeticao/05-reajuste-salarial.js) | Arredondamento de centavos |

</details>

<details>
<summary><strong>04 · Funções</strong></summary>

<br>

![parâmetros](https://img.shields.io/badge/par%C3%A2metros-7C3AED?style=flat-square)
![return](https://img.shields.io/badge/return-7C3AED?style=flat-square)
![arrow
