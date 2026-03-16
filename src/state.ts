import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";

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
        nextLocationsURL: "https://pokeapi.co/api/v2/location-area/?offset=0&limit=20"
    };
}