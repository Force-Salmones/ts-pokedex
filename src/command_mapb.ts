import { PokeAPI } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandMapb(state: State){
    const api = state.api;
    if (state.prevLocationsURL === null){
        console.log("You're on the first page");
        return;
    }
    const data = await api.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
    for (const result of data.results){
        console.log(result.name);
    }
}