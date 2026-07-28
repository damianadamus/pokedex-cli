import {initState} from "./state.js";
import {startREPL} from "./repl.js";

function main(): void {
    const state = initState();

    startREPL(state);
}

main();