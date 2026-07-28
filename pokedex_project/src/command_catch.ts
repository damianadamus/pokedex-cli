import type {State} from "./state.js";

export async function commandCatch(
    state: State,
    pokemonName: string
): Promise<void> {
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

    const catchChance = 100 / pokemon.base_experience;

    if (Math.random() < catchChance) {
        console.log(`${pokemonName} was caught!`);
        console.log("You may now inspect it with the inspect command.");

        state.pokedex[pokemonName] = pokemon;
    } else {
        console.log(`${pokemonName} escaped!`);
    }
}