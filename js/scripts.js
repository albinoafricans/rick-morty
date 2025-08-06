// URL da API REST - Rick and Morty
const urlAPI = "https://rickandmortyapi.com/api"

// Elementos do HTML
const txtCharacterId = document.getElementById('txtCaracterId');
const imgCharacter = document.getElementById('imgCaracter')
const btnGo = document.getElementById('btnGo');
const preContentView = document.getElementById('preContentView');

// Consulta Character via Id 
const consultCharacterById = (value) => {
    const result = fetch(`${urlAPI}/character/${value}`)
        .then((res) => res.json())
        .then((data) => {
            console.log(data)
            return data;
        });

        return result;
    }

consultCharacterById(3);

btnGo.addEventListener('click', () => {

});