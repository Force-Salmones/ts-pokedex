import { PokeAPI } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandMap(state: State){
    const api = state.api;
    if (state.nextLocationsURL === null){
        console.log("You're on the last page");
        return;
    }
    const data = await api.fetchLocations(state.nextLocationsURL);
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
    for (const result of data.results){
        console.log(result.name);
    }
}