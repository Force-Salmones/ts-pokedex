import { getCommands, State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase()
        .split(/\s+/)
        .map((e) => e.trim())
        .filter((e) => e !== "");
};

export async function startREPL(state: State): Promise<void>{
    const rl = state.readLine;
    const commands = state.commands;

    rl.prompt();

    rl.on('line', (line) => {
        const cleanedInput = cleanInput(line);
        if (cleanedInput.length !== 0){
            if (cleanedInput[0] in commands){
                commands[cleanedInput[0]].callback(state,...cleanedInput.slice(1));
            } else {
                console.log("Unknown command");
            }
        }
        rl.prompt();
    });

}