import { State } from "./state.js";
import { PokeAPI } from "./pokeapi.js";

export async function commandExplore(state: State, ...args: string[]){
    const api = state.api;
    const data = await api.fetchLocation(args[0]);
    if (data === null){return;}
    for (const pokemon of data.pokemon_encounters){
        console.log(pokemon.pokemon.name);
    }
}