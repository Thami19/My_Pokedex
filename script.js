const pokemonList = document.getElementById('pokemonList');
const loadMoreButton = document.getElementById('loadMore');

let offset = 0;
const limit = 10;

function convertPokemonToHtml(pokemon) {
    const types = pokemon.types.map(t => `<span class="type ${t.type.name}">${t.type.name}</span>`).join('');
    return `
        <li class="pokemon ${pokemon.types[0].type.name}">
            <h2>${pokemon.name}</h2>
            <p>#${pokemon.id}</p>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <div class="types">${types}</div>
        </li>
    `;
}

function loadPokemons(offset, limit) {
    fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`)
        .then(response => response.json())
        .then(json => {
            const promises = json.results.map(p => fetch(p.url).then(res => res.json()));
            Promise.all(promises).then(pokemons => {
                pokemons.forEach(pokemon => {
                    pokemonList.innerHTML += convertPokemonToHtml(pokemon);
                });
            });
        });
}

loadMoreButton.addEventListener('click', () => {
    offset += limit;
    loadPokemons(offset, limit);
});

// Carrega os primeiros pokémons
loadPokemons(offset, limit);
