# consulta da API Rick and Morty utilizando FetchAPI + addEventListener + preventDefault + async + await




## exemplos de funções anônimas - arrow functions =>


Em JavaScript, => é conhecido como a "arrow function" ou "função seta". É uma forma mais curta e concisa de definir funções anônimas. As funções de seta não têm seu próprio "this", elas herdam o "this" do contexto em que foram definidas. Além disso, elas não podem ser usadas como construtores e não possuem um objeto arguments.

exemplos:

- utilizando function

    function somar(x, y) {
      return x + y;
    }

- arrow

    const somar = (x, y) => x + y;

- outro exemplo:

    const verificarPar = (numero) => {
      if (numero % 2 === 0) {
        return true;
      } else {
        return false;
      }
    };


- Diferenças em relação às funções normais:

    this:
    Em arrow functions, o valor de this é sempre o do contexto léxico em que a função foi definida, enquanto em funções normais, o valor de this pode variar dependendo de como a função é chamada.
    arguments:
    Arrow functions não têm seu próprio objeto arguments. Se você precisar acessar os argumentos, deve usar parâmetros de resto (...args).
    new:
    Você não pode usar a palavra-chave new com arrow functions, pois elas não são construtoras
    

## para que serve a crase ou template literals ?

Em JavaScript, o termo "crase" se refere ao uso do caractere ` (acento grave)` para definir template literals (ou template strings). Esses literais permitem criar strings de forma mais flexível, incluindo expressões JavaScript dentro delas, e também podem abranger várias linhas.

exemplos:

   let nome = "Mundo";
   let saudacao = `Olá, ${nome}!`; // O texto "Olá, Mundo!"

   let preco = 10;
   let mensagem = `O preço é: ${preco * 2}`; // O texto "O preço é: 20"

   let texto = `
     Este é um texto
     que abrange várias
     linhas.
   `;


- Vantagens de usar template literals:

    - Legibilidade:
        O código fica mais claro e fácil de entender, especialmente ao lidar com strings complexas. 
    - Concatenção simplificada:
        Não é mais necessário usar o operador + para concatenar strings e variáveis. 
    - Suporte a strings multilinhas:
        Não é preciso usar caracteres de escape para quebrar a linha. 
    - Interpolação de expressões:
        É possível executar expressões JavaScript dentro da string, como cálculos matemáticos, chamadas de funções, etc

    exemplo: 

        let nome = "João";
        let idade = 30;

        let mensagem = `
        Nome: ${nome}
        Idade: ${idade}
        Idade dobrada: ${idade * 2}
        `;

        console.log(mensagem);

        resultado:

        Nome: João
        Idade: 30
        Idade dobrada: 60

## referencias

https://rickandmortyapi.com/
[CONSUMO DE API COM FETCH, THEN E ASYNC AWAIT EM JAVASCRIPT - RICK AND MORTY API - PARTE 1](https://www.youtube.com/watch?v=NJzNc8-KqQI)

[FILTRANDO INFORMAÇÕES DE UMA API - RICK AND MORTY API - PARTE 2](https://www.youtube.com/watch?v=15jdTShGU-A&list=TLPQMDYwODIwMjXExnge8RolIw&index=1)

https://appwrk.com/resolving-favicon-ico-404-errors


- javascript videos

https://www.youtube.com/watch?v=N0jvupDifD0

https://www.youtube.com/watch?v=GO58aJ0pPiw&list=PLylCwvNCtoakcoKsxUXufGFfGVrXLYkpr
