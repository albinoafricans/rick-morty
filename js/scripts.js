
const btnGo = document.getElementById('btn-go')
const urlAPI = "https://rickandmortyapi.com/api"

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