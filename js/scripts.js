// URL da API REST - Rick and Morty
const urlAPI = "https://rickandmortyapi.com/api"

// Captura de elementos do HTML
const txtCharacterId = document.getElementById('txtCaracterId');
const imgCharacter = document.getElementById('imgCaractere')
const btnGo = document.getElementById('btnGo');
const preContentView = document.getElementById('preContentView');

// Consulta Characteres via Id
// executamos a função fetch, retornando uma Promisse em result
// convertemos o retorno (response) da promisse do fetch em json() que também é uma Promisse
// entao, após o processamento da função json(), retornará à variável : data
// Após os processamentos assincronos das Pomisses (fetch e json), retornamos : result
const consultaCharacterById = (value) => {
    const result = fetch(`${urlAPI}/character/${value}`)  
        .then((response) => response.json())  
        .then((data) => {  
            console.log(data)
            return data;
        });

        return result;
    }

 //consultaCharacterById(3);


// Adicionamos um listener ao elemento button : btnGo, através de um evento: click, no caso
// Utilizamos o preventDefault, capturando assim o evento, dessa maneira não será realizado o refresh da página
// Manipulação DOM :
// Populamos o elemento <pre> : preContentView
// Informamos que é um função assincrona, esperando a função consultaCharacterById retornar valores
// Mostramos todo o retorno no elemento <pre> utilizando a função JSON.stringify() para 'ajeitarmos' a formatação
// Capturando o valor da URL da imagem para popular o elemento img : imgCharacter
btnGo.addEventListener('click', async (event) => {

     event.preventDefault();

    const result = await consultaCharacterById(txtCharacterId.value);

    preContentView.textContent = `${JSON.stringify(result, undefined, 2)}`;

    imgCharacter.src = `${result.image}`;

});