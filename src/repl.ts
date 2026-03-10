import { createInterface } from 'node:readline';
import { stdin, stdout } from 'node:process';
import { CLICommand, getCommands } from "./CLICommand.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase()
        .split(/\s+/)
        .map((e) => e.trim())
        .filter((e) => e !== "");
};

export function startREPL(): void{
    const rl = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Hello! > ",
    });

    rl.prompt();

    rl.on('line', (line) => {
        const cleanedInput = cleanInput(line);
        if (cleanedInput.length !== 0){
            if (cleanedInput[0] in getCommands()){
                getCommands()[cleanedInput[0]].callback(getCommands());
            } else {
                console.log("Unknown command");
            }
        }
        rl.prompt();
    });

}