# Módulo 01 · Lógica de Programação para Web

<div align="center">

![Descomplica VNT 4.0](https://img.shields.io/badge/Descomplica-VNT%204.0-6C3CE9?style=for-the-badge&logo=readthedocs&logoColor=white)
![Módulo 01](https://img.shields.io/badge/Módulo-01%20·%20Lógica-8B5CF6?style=for-the-badge)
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
    A("Introdução") --> B("Condicionais")
    B --> C("Repetição")
    C --> D("Funções")
    D --> E("Arrays")
    E --> F("Menor valor")
    F --> G("Ordenação")
    G --> H("Projeto final")

    style A fill:#2E1065,stroke:#A78BFA,color:#fff
    style B fill:#3B0764,stroke:#A78BFA,color:#fff
    style C fill:#4C1D95,stroke:#A78BFA,color:#fff
    style D fill:#5B21B6,stroke:#A78BFA,color:#fff
    style E fill:#6D28D9,stroke:#C4B5FD,color:#fff
    style F fill:#7C3AED,stroke:#C4B5FD,color:#fff
    style G fill:#8B5CF6,stroke:#DDD6FE,color:#fff
    style H fill:#A78BFA,stroke:#EDE9FE,color:#1E1B4B

    linkStyle default stroke:#A78BFA,stroke-width:2px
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

Clique em cada aula para ver os exercícios e os casos tratados.

<details>
<summary><img src="https://img.shields.io/badge/01%20%C2%B7%20Introdu%C3%A7%C3%A3o%20%C3%A0%20L%C3%B3gica-5%20exerc%C3%ADcios-7C3AED?style=for-the-badge&labelColor=4C1D95" alt="01 · Introdução à Lógica de Programação · 5 exercícios" /></summary>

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
<summary><img src="https://img.shields.io/badge/02%20%C2%B7%20Estrutura%20Condicional-6%20exerc%C3%ADcios-7C3AED?style=for-the-badge&labelColor=4C1D95" alt="02 · Estrutura Condicional · 6 exercícios" /></summary>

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
<summary><img src="https://img.shields.io/badge/03%20%C2%B7%20Estrutura%20de%20Repeti%C3%A7%C3%A3o-5%20exerc%C3%ADcios-7C3AED?style=for-the-badge&labelColor=4C1D95" alt="03 · Estrutura de Repetição · 5 exercícios" /></summary>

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
<summary><img src="https://img.shields.io/badge/04%20%C2%B7%20Fun%C3%A7%C3%B5es-5%20exerc%C3%ADcios-7C3AED?style=for-the-badge&labelColor=4C1D95" alt="04 · Funções · 5 exercícios" /></summary>

<br>

![parâmetros](https://img.shields.io/badge/par%C3%A2metros-7C3AED?style=flat-square)
![return](https://img.shields.io/badge/return-7C3AED?style=flat-square)
![arrow functions](https://img.shields.io/badge/arrow%20functions-7C3AED?style=flat-square)
![recursão](https://img.shields.io/badge/recurs%C3%A3o-7C3AED?style=flat-square)

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Par ou ímpar com função](04-funcoes/01-par-ou-impar.js) | Número decimal, texto |
| 02 | [Fatorial com recursão](04-funcoes/02-fatorial.js) | Negativos, decimais, números grandes demais para `Number` |
| 03 | [Sequência de Fibonacci](04-funcoes/03-fibonacci.js) | Quantidade de termos recebida por parâmetro |
| 04 | [Tabuada de 1 a 10](04-funcoes/04-tabuada.js) | Valor fora de 1 a 10, decimal |
| 05 | [Três números em ordem decrescente](04-funcoes/05-ordem-decrescente.js) | Valores repetidos |

</details>

<details>
<summary><img src="https://img.shields.io/badge/05%20%C2%B7%20Arrays%20%28Vetores%20e%20Matrizes%29-4%20exerc%C3%ADcios-7C3AED?style=for-the-badge&labelColor=4C1D95" alt="05 · Arrays (Vetores e Matrizes) · 4 exercícios" /></summary>

<br>

![vetores](https://img.shields.io/badge/vetores-7C3AED?style=flat-square)
![matrizes](https://img.shields.io/badge/matrizes-7C3AED?style=flat-square)
![map](https://img.shields.io/badge/map-7C3AED?style=flat-square)
![filter](https://img.shields.io/badge/filter-7C3AED?style=flat-square)
![reduce](https://img.shields.io/badge/reduce-7C3AED?style=flat-square)

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Média da turma e alunos acima dela](05-arrays/01-media-turma.js) | Nenhum aluno acima da média |
| 02 | [Tabela de campeonato com ida e volta](05-arrays/02-tabela-campeonato.js) | Nome vazio, times repetidos |
| 03 | [Somas em uma matriz 3x3](05-arrays/03-somas-matriz.js) | Entrada inválida em qualquer posição |
| 04 | [Matriz sem negativos](05-arrays/04-matriz-sem-negativos.js) | Matriz original preservada |

</details>

<details>
<summary><img src="https://img.shields.io/badge/06%20%C2%B7%20Encontrando%20o%20Menor%20Valor-4%20exerc%C3%ADcios-7C3AED?style=for-the-badge&labelColor=4C1D95" alt="06 · Encontrando o Menor Valor · 4 exercícios" /></summary>

<br>

![maior e menor](https://img.shields.io/badge/maior%20e%20menor-7C3AED?style=flat-square)
![médias](https://img.shields.io/badge/m%C3%A9dias-7C3AED?style=flat-square)
![números aleatórios](https://img.shields.io/badge/n%C3%BAmeros%20aleat%C3%B3rios-7C3AED?style=flat-square)

| # | Exercício | Casos tratados |
|---|-----------|----------------|
| 01 | [Professor com maior salário](06-menor-valor/01-maior-salario.js) | Empate no maior salário |
| 02 | [Estatísticas de 50 números aleatórios](06-menor-valor/02-estatisticas-aleatorias.js) | Limites da faixa incluídos corretamente |
| 03 | [Alturas e médias por sexo](06-menor-valor/03-alturas.js) | Grupo sem nenhuma pessoa de um dos sexos (divisão por zero) |
| 04 | [Lucro das mercadorias](06-menor-valor/04-lucro-mercadorias.js) | Preço de compra zero, venda abaixo da compra (prejuízo) |

</details>

<details>
<summary><img src="https://img.shields.io/badge/07%20%C2%B7%20Selecionando%20e%20Ordenando-5%20exerc%C3%ADcios-7C3AED?style=for-the-badge&labelColor=4C1D95" alt="07 · Selecionando e Ordenando · 5 exercícios" /></summary>

<br>

![sort](https://img.shields.io/badge/sort-7C3AED?style=flat-square)
![insertion sort](https://img.shields.io/badge/insertion%20sort-7C3AED?style=flat-square)
![selection sort](https://img.shields.io/badge/selection%20sort-7C3AED?style=flat-square)
![aleatórios sem repetição](https://img.shields.io/badge/aleat%C3%B3rios%20sem%20repeti%C3%A7%C3%A3o-7C3AED?style=flat-square)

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

**[Jogo da Velha](08-projeto-final/)**: simula as jogadas e mostra o resultado, com vitória na horizontal, na vertical ou na diagonal, ou empate. Reúne e aplica o que foi trabalhado ao longo do módulo.

---

## Organização da pasta

```text
01-logica-de-programacao/
├── 01-introducao-logica/
├── 02-estrutura-condicional/
├── 03-estrutura-repeticao/
├── 04-funcoes/
├── 05-arrays/
├── 06-menor-valor/
├── 07-ordenacao/
├── 08-projeto-final/
└── README.md
```

---

<div align="center">

[Voltar para o README principal](../README.md)

Desenvolvido por **Paula Femina** · [GitHub](https://github.com/Paula-Thamyres)

</div>
