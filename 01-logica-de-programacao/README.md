# Módulo 01 · Lógica de Programação para Web

Exercícios do curso de lógica refeitos com JavaScript moderno. Cada um resolve o que foi pedido e trata os casos que quebrariam a lógica, listados na coluna **Casos tratados**.

[Voltar para o README principal](../README.md)

## Como rodar

A partir da raiz do repositório:

```bash
node 01-logica-de-programacao/01-introducao-logica/01-media-aluno.js
```

Troque o caminho pelo exercício que quiser rodar.

---

## 01 · Introdução à Lógica de Programação

| # | Exercício | Casos tratados | Arquivo |
|---|-----------|----------------|---------|
| 01 | Média de três notas com o nome do aluno | Entrada vazia, texto, nota fora de 0 a 10, vírgula decimal | [01-media-aluno.js](01-introducao-logica/01-media-aluno.js) |
| 02 | Área e perímetro do círculo a partir do raio | Raio zero ou negativo, texto | [02-circulo-area-perimetro.js](01-introducao-logica/02-circulo-area-perimetro.js) |
| 03 | Conversão de Fahrenheit para Celsius | Texto, vírgula decimal, temperatura abaixo do zero absoluto (−459,67 °F) | [03-fahrenheit-celsius.js](01-introducao-logica/03-fahrenheit-celsius.js) |
| 04 | Comparações entre três valores (a=b, a>b, a>=b, c<b, c!=b) | Entrada vazia, texto | [04-comparacao-valores.js](01-introducao-logica/04-comparacao-valores.js) |
| Desafio | Verificar se três lados formam um triângulo e classificar | Lados zero ou negativos, lados que não formam triângulo | [desafio-triangulo.js](01-introducao-logica/desafio-triangulo.js) |

## 02 · Estrutura Condicional

| # | Exercício | Casos tratados | Arquivo |
|---|-----------|----------------|---------|
| 01 | Par ou ímpar para números positivos | Número decimal, zero (não é positivo nem negativo) | [01-par-ou-impar.js](02-estrutura-condicional/01-par-ou-impar.js) |
| 02 | Aprovação de financiamento (até 5 vezes o salário) | Salário ou financiamento zero ou negativo | [02-financiamento.js](02-estrutura-condicional/02-financiamento.js) |
| 03 | Situação do aluno: aprovado, recuperação ou reprovado | Nota fora de 0 a 10, médias exatamente 5 e 7 | [03-situacao-aluno.js](02-estrutura-condicional/03-situacao-aluno.js) |
| 04 | Programa Solidário com `switch` | Opção inválida, valor livre zero ou negativo | [04-programa-solidario.js](02-estrutura-condicional/04-programa-solidario.js) |
| 05 | Cálculo do IMC e situação da pessoa | Peso ou altura zero ou negativos, altura digitada em centímetros | [05-imc.js](02-estrutura-condicional/05-imc.js) |
| Desafio | Três valores em ordem crescente, decrescente ou com o maior no meio | Opção inválida, valores repetidos | [desafio-ordenacao-tres-valores.js](02-estrutura-condicional/desafio-ordenacao-tres-valores.js) |

## 03 · Estrutura de Repetição

| # | Exercício | Casos tratados | Arquivo |
|---|-----------|----------------|---------|
| 01 | Número primo | 0, 1, negativos e decimais | [01-numero-primo.js](03-estrutura-repeticao/01-numero-primo.js) |
| 02 | Senha até acertar | Espaços antes ou depois da senha | [02-validacao-senha.js](03-estrutura-repeticao/02-validacao-senha.js) |
| 03 | Quadrante de vários pontos até uma coordenada nula | Texto, ponto sobre um dos eixos | [03-quadrantes.js](03-estrutura-repeticao/03-quadrantes.js) |
| 04 | Pesquisa de preferência de produtos | Código inválido, pesquisa encerrada sem nenhuma compra | [04-pesquisa-produtos.js](03-estrutura-repeticao/04-pesquisa-produtos.js) |
| 05 | Evolução do salário de 2018 a 2023 | Arredondamento de centavos | [05-reajuste-salarial.js](03-estrutura-repeticao/05-reajuste-salarial.js) |

## 04 · Funções

| # | Exercício | Casos tratados | Arquivo |
|---|-----------|----------------|---------|
| 01 | Par ou ímpar com função | Número decimal, texto | [01-par-ou-impar.js](04-funcoes/01-par-ou-impar.js) |
| 02 | Fatorial com recursão | Negativos, decimais, números grandes demais para `Number` | [02-fatorial.js](04-funcoes/02-fatorial.js) |
| 03 | Os 10 primeiros termos de Fibonacci | Quantidade de termos recebida por parâmetro | [03-fibonacci.js](04-funcoes/03-fibonacci.js) |
| 04 | Tabuada de um número de 1 a 10 | Valor fora de 1 a 10, decimal | [04-tabuada.js](04-funcoes/04-tabuada.js) |
| 05 | Três números em ordem decrescente | Valores repetidos | [05-ordem-decrescente.js](04-funcoes/05-ordem-decrescente.js) |

## 05 · Arrays (Vetores e Matrizes)

| # | Exercício | Casos tratados | Arquivo |
|---|-----------|----------------|---------|
| 01 | Média da turma e alunos acima dela | Nenhum aluno acima da média | [01-media-turma.js](05-arrays/01-media-turma.js) |
| 02 | Tabela de campeonato com ida e volta | Nome vazio, times repetidos | [02-tabela-campeonato.js](05-arrays/02-tabela-campeonato.js) |
| 03 | Somas em uma matriz 3x3 (total, linha, coluna, diagonal) | Entrada inválida em qualquer posição | [03-somas-matriz.js](05-arrays/03-somas-matriz.js) |
| 04 | Matriz 3x4 com negativos trocados por zero | Matriz original preservada (sem alterar o array de entrada) | [04-matriz-sem-negativos.js](05-arrays/04-matriz-sem-negativos.js) |

## 06 · Encontrando o Menor Valor

| # | Exercício | Casos tratados | Arquivo |
|---|-----------|----------------|---------|
| 01 | Salário dos professores e quem ganha mais | Empate no maior salário | [01-maior-salario.js](06-menor-valor/01-maior-salario.js) |
| 02 | Maior, menor e média de 50 números aleatórios | Limites da faixa incluídos corretamente | [02-estatisticas-aleatorias.js](06-menor-valor/02-estatisticas-aleatorias.js) |
| 03 | Alturas: maior, menor e médias por sexo | Grupo sem nenhuma pessoa de um dos sexos (divisão por zero) | [03-alturas.js](06-menor-valor/03-alturas.js) |
| 04 | Faixas de lucro das mercadorias e totais | Preço de compra zero, venda abaixo da compra (prejuízo) | [04-lucro-mercadorias.js](06-menor-valor/04-lucro-mercadorias.js) |

## 07 · Selecionando e Ordenando

| # | Exercício | Casos tratados | Arquivo |
|---|-----------|----------------|---------|
| 01 | Vetor de 10 posições em ordem crescente | Ordenação numérica (o `sort()` padrão compara como texto) | [01-ordenar-vetor.js](07-ordenacao/01-ordenar-vetor.js) |
| 02 | Vetor de 8 números em ordem crescente e decrescente | Vetor original preservado | [02-crescente-decrescente.js](07-ordenacao/02-crescente-decrescente.js) |
| 03 | Jogo da Mega-Sena aleatório | Números sem repetição, entre 1 e 60 | [03-mega-sena.js](07-ordenacao/03-mega-sena.js) |
| 04 | 20 números aleatórios de 0 a 1000 ordenados | Limites da faixa incluídos | [04-ordenar-0-a-1000.js](07-ordenacao/04-ordenar-0-a-1000.js) |
| 05 | 7 números aleatórios de −200 a 200 ordenados | Ordenação correta com negativos | [05-ordenar-negativos.js](07-ordenacao/05-ordenar-negativos.js) |

## 08 · Projeto Final

| Projeto | Descrição | Pasta |
|---------|-----------|-------|
| Jogo da Velha | Simula as jogadas e mostra o resultado: vitória na horizontal, vertical ou diagonal, ou empate | [08-projeto-final/](08-projeto-final/) |
