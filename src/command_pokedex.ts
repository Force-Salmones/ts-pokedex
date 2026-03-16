import { State } from "./state.js";

export async function commandPokedex(state: State){
    if (Object.keys(state.pokedex).length === 0){
        console.log("Your pokedex is empty!");
    } else {
        console.log("Your pokedex:");
        for (const key of Object.keys(state.pokedex)){
            console.log(`- ${state.pokedex[key].name}`);
        }
    }
}