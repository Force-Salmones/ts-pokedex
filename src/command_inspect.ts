import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]){
    const name = args[0].toLowerCase()
    if (name in state.pokedex){
        const pm = state.pokedex[name]
        console.log(`
Name: ${pm.name}
Height: ${pm.height}
Weight: ${pm.weight}
Stats:
    -hp: ${pm.stats[0].base_stat}
    -attack: ${pm.stats[1].base_stat}
    -defense: ${pm.stats[2].base_stat}
    -special-attack: ${pm.stats[3].base_stat}
    -special-defense: ${pm.stats[4].base_stat}
    -speed: ${pm.stats[5].base_stat}
Types:
    - ${pm.types[0].type.name}
    ${pm.types.length === 2 ? `- ${pm.types[1].type.name}\n` : "" }`);
    } else {
        console.log("No such record in the pokedex!");
    }
}