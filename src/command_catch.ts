import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]){
    const api = state.api;
    const data = await api.fetchPokemon(args[0]);
    if (data === null){return;}
    console.log(`Throwing a Pokeball at ${args[0]}...`);
    const success = Math.random() * 700 > data.base_experience;
    if (success){
        console.log(`${args[0]} was caught!`);
        state.pokedex[data.name] = data;
    } else {
        console.log(`${args[0]} escaped!`);
    }
}