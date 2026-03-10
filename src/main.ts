import { startREPL } from "./repl.js";
import { initState } from "./state.js";

function main() {
    const myState = initState();
    startREPL(myState);
}

main();