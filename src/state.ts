import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
}

export type State = {
    readLine: Interface,
    commands: Record<string, CLICommand>,
    api: PokeAPI,
    prevLocationsURL: string | null,
    nextLocationsURL: string | null,
    pokedex: Record<string, Pokemon>,
}

export function getCommands(): Record<string, CLICommand>{
    return {
        exit:{
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help:{
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map:{
            name: "map",
            description: "Displays the names of 20 location areas in the Pokemon world.",
            callback: commandMap,
        },
        mapb:{
            name: "mapb",
            description: "Displays the names of 20 location areas in the Pokemon world.",
            callback: commandMapb,
        },
        explore:{
            name: "explore",
            description: "Displays the names of all pokemon found in a given location.",
            callback: commandExplore,
        },
        catch:{
            name: "catch",
            description: "Attempt to catch a pokemon and add it to your pokedex.",
            callback: commandCatch,
        },
        inspect:{
            name: "inspect",
            description: "See information about a pokemon you've caught.",
            callback: commandInspect,
        },
        pokedex:{
            name: "pokedex",
            description: "See all of the pokemon you've caught!",
            callback: commandPokedex,
        },
    }
}

export function initState(): State{
        const rl = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Hello! > ",
    });
    
    return {
        readLine: rl, 
        commands: getCommands(),
        api: new PokeAPI,
        prevLocationsURL: null,
        nextLocationsURL: "https://pokeapi.co/api/v2/location-area/?offset=0&limit=20",
        pokedex: {},
    };
}