// URL da API REST - Rick and Morty
const urlAPI = "https://rickandmortyapi.com/api"

// Captura de elementos do HTML
const txtCharacterId = document.getElementById('txtCaracterId');
const imgCharacter = document.getElementById('imgCaracter')
const btnGo = document.getElementById('btnGo');
const preContentView = document.getElementById('preContentView');

// Consulta Character via Id 
const consultCharacterById = (value) => {
    const result = fetch(`${urlAPI}/character/${value}`)  // executando função fetch retornando uma Promisse em result
        .then((response) => response.json())  // convertendo o retorno (response) da promisse da função fetch em json(), também uma Promisse
        .then((data) => {  // entao, apos o processamento colocar na variável data 
            console.log(data)
            return data;
        });

        return result;
    }

consultCharacterById(3);


// Adicionando um listener ao botao através de um evento: click 
btnGo.addEventListener('click', () => {

});