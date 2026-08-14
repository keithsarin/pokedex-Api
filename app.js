
let inputPokemon = document.querySelector("#input-pokemon");
let botonPokedex = document.querySelector(".btn-pokedex");
let resultadoPokedex = document.querySelector(".resultado-pokedex");


botonPokedex.addEventListener("click", () => {
   resultadoPokedex.innerHTML = "";
   let pokemon = inputPokemon.value.toLowerCase().trim();
   if (pokemon !== "") {
       peticionPokemon(pokemon);
   }
});

function peticionPokemon(pokemon) {
    let urlPoke = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;
    
    fetch(urlPoke, {
        method: "GET"
    }).then((respuesta) => {
        if (!respuesta.ok) {
            throw new Error("Pokémon no encontrado");
        }
        return respuesta.json();
    })
    .then((datos) => {

        let habilidades = datos.abilities.map(a => a.ability.name).join(", ");
        let tipos = datos.types.map(t => t.type.name).join(", ");

        let imagen = datos.sprites.other['official-artwork'].front_default;

        resultadoPokedex.innerHTML = `
            <div class="card border-danger shadow" style="width: 18rem;">
                <div class="bg-light p-3 text-center">
                    <img src="${imagen}" class="card-img-top w-75" alt="${datos.name}">
                </div>
                <div class="card-body">
                    <h4 class="card-title text-capitalize fw-bold">
                        ${datos.name} <span class="text-muted fs-5">#${datos.id}</span>
                    </h4>
                    <hr>
                    <p class="card-text mb-1"><strong>Tipo:</strong> <span class="text-capitalize">${tipos}</span></p>
                    <p class="card-text mb-1"><strong>Habilidades:</strong> <span class="text-capitalize">${habilidades}</span></p>
                    <p class="card-text mb-1"><strong>Peso:</strong> ${datos.weight / 10} kg</p>
                    <p class="card-text mb-1"><strong>Altura:</strong> ${datos.height / 10} m</p>
                </div>
            </div>
        `;
    }).catch((error) => {
        console.log(error);

        resultadoPokedex.innerHTML = `
            <div class="alert alert-warning" role="alert">
                ¡Ups! Pokémon no encontrado. Verifica el nombre o el número e intenta de nuevo.
            </div>
        `;
    });
}