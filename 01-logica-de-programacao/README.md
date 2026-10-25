<div align="center">

# Lógica de Programação para Web

![Descomplica VNT 4.0](https://img.shields.io/badge/Descomplica-VNT%204.0-6C3CE9?style=for-the-badge&logo=readthedocs&logoColor=white)
![Módulo 01](https://img.shields.io/badge/Módulo-01-8B5CF6?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

**34 exercícios · 8 aulas · 1 projeto final**

</div>

---

## Sobre o módulo

Aqui estão os exercícios do curso de lógica, refeitos com JavaScript moderno. Primeiro resolvo o que foi pedido. Depois me pergunto o que pode quebrar a lógica e trato esses casos no código. Cada exercício mostra, na tabela, os casos que foram tratados.

```mermaid
flowchart LR
    A["Introdução"] --> B["Condicionais"] --> C["Repetição"] --> D["Funções"]
    D --> E["Arrays"] --> F["Menor valor"] --> G["Ordenação"] --> H["Projeto final"]

    style A fill:#4C1D95,color:#fff
    style B fill:#5B21B6,color:#fff
    style C fill:#6D28D9,color:#fff
    style D fill:#7C3AED,color:#fff
    style E fill:#8B5CF6,color:#fff
    style F fill:#A78BFA,color:#000
    style G fill:#C4B5FD,color:#000
    style H fill:#10B981,color:#fff
```

## Como rodar

A partir da raiz do repositório, com Node.js 20 ou superior:

```bash
node 01-logica-de-programacao/01-introducao-logica/01-media-aluno.js
```

---

## Exercícios

Clique em cada aula para ver os exercícios.

<details>
<summary><strong>01 · Introdução à Lógica de Programação</strong> &nbsp;·&nbsp; 5 exercícios</summary>

<br>

`entrada e saída` `variáveis` `operadores` `conversão de tipos`

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Média de três notas com o nome do aluno](01-introducao-logica/01-media-aluno.js) | Entrada vazia, texto, nota fora de 0 a 10, vírgula decimal |
| 02 | [Área e perímetro do círculo](01-introducao-logica/02-circulo-area-perimetro.js) | Raio zero ou negativo, texto |
| 03 | [Fahrenheit para Celsius](01-introducao-logica/03-fahrenheit-celsius.js) | Texto, vírgula decimal, temperatura abaixo do zero absoluto (−459,67 °F) |
| 04 | [Comparações entre três valores](01-introducao-logica/04-comparacao-valores.js) | Entrada vazia, texto |
| Desafio | [Triângulo: existe? Qual o tipo?](01-introducao-logica/desafio-triangulo.js) | Lados zero ou negativos, lados que não formam triângulo |

</details>

<details>
<summary><strong>02 · Estrutura Condicional</strong> &nbsp;·&nbsp; 6 exercícios</summary>

<br>

`if / else` `else if` `switch` `operadores lógicos`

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
<summary><strong>03 · Estrutura de Repetição</strong> &nbsp;·&nbsp; 5 exercícios</summary>

<br>

`while` `do...while` `for` `acumuladores e contadores`

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Número primo](03-estrutura-repeticao/01-numero-primo.js) | 0, 1, negativos e decimais |
| 02 | [Senha até acertar](03-estrutura-repeticao/02-validacao-senha.js) | Espaços antes ou depois da senha |
| 03 | [Quadrante de vários pontos](03-estrutura-repeticao/03-quadrantes.js) | Texto, ponto sobre um dos eixos |
| 04 | [Pesquisa de produtos](03-estrutura-repeticao/04-pesquisa-produtos.js) | Código inválido, pesquisa encerrada sem nenhuma compra |
| 05 | [Evolução do salário de 2018 a 2023](03-estrutura-repeticao/05-reajuste-salarial.js) | Arredondamento de centavos |

</details>

<details>
<summary><strong>04 · Funções</strong> &nbsp;·&nbsp; 5 exercícios</summary>

<br>

`parâmetros` `return` `arrow functions` `recursão`

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Par ou ímpar com função](04-funcoes/01-par-ou-impar.js) | Número decimal, texto |
| 02 | [Fatorial com recursão](04-funcoes/02-fatorial.js) | Negativos, decimais, números grandes demais para `Number` |
| 03 | [Sequência de Fibonacci](04-funcoes/03-fibonacci.js) | Quantidade de termos recebida por parâmetro |
| 04 | [Tabuada de 1 a 10](04-funcoes/04-tabuada.js) | Valor fora de 1 a 10, decimal |
| 05 | [Três números em ordem decrescente](04-funcoes/05-ordem-decrescente.js) | Valores repetidos |

</details>

<details>
<summary><strong>05 · Arrays (Vetores e Matrizes)</strong> &nbsp;·&nbsp; 4 exercícios</summary>

<br>

`vetores` `matrizes` `map` `filter` `reduce`

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Média da turma e alunos acima dela](05-arrays/01-media-turma.js) | Nenhum aluno acima da média |
| 02 | [Tabela de campeonato com ida e volta](05-arrays/02-tabela-campeonato.js) | Nome vazio, times repetidos |
| 03 | [Somas em uma matriz 3x3](05-arrays/03-somas-matriz.js) | Entrada inválida em qualquer posição |
| 04 | [Matriz sem negativos](05-arrays/04-matriz-sem-negativos.js) | Matriz original preservada |

</details>

<details>
<summary><strong>06 · Encontrando o Menor Valor</strong> &nbsp;·&nbsp; 4 exercícios</summary>

<br>

`maior e menor` `médias` `números aleatórios`

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Professor com maior salário](06-menor-valor/01-maior-salario.js) | Empate no maior salário |
| 02 | [Estatísticas de 50 números aleatórios](06-menor-valor/02-estatisticas-aleatorias.js) | Limites da faixa incluídos corretamente |
| 03 | [Alturas e médias por sexo](06-menor-valor/03-alturas.js) | Grupo sem nenhuma pessoa de um dos sexos (divisão por zero) |
| 04 | [Lucro das mercadorias](06-menor-valor/04-lucro-mercadorias.js) | Preço de compra zero, venda abaixo da compra (prejuízo) |

</details>

<details>
<summary><strong>07 · Selecionando e Ordenando</strong> &nbsp;·&nbsp; 5 exercícios</summary>

<br>

`sort` `insertion sort` `selection sort` `aleatórios sem repetição`

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Vetor em ordem crescente](07-ordenacao/01-ordenar-vetor.js) | Ordenação numérica (o `sort()` padrão compara como texto) |
| 02 | [Crescente e decrescente](07-ordenacao/02-crescente-decrescente.js) | Vetor original preservado |
| 03 | [Jogo da Mega-Sena](07-ordenacao/03-mega-sena.js) | Números sem repetição, entre 1 e 60 |
| 04 | [20 aleatórios de 0 a 1000](07-ordenacao/04-ordenar-0-a-1000.js) | Limites da faixa incluídos |
| 05 | [7 aleatórios de −200 a 200](07-ordenacao/05-ordenar-negativos.js) | Ordenação correta com negativos |

</details>

---

## Projeto final

<table>
<tr>
<td>

**[Jogo da Velha](08-projeto-final/)**

Simula as jogadas e mostra o resultado: vitória na horizontal, na vertical ou na diagonal, ou empate. Reúne o que foi trabalhado no módulo: matriz, laços, condicionais e funções.

</td>
</tr>
</table>

---

<div align="center">

[Voltar para o README principal](../README.md)

</div>
