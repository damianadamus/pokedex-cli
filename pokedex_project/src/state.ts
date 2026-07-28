import {createInterface, type Interface} from "node:readline";
import {getCommands} from "./command.js";
import {PokeAPI} from "./pokeapi.js";
import {Cache} from "./pokecache.js";

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
    types: {
        type: {
            name: string;
        };
    }[];
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    cache: Cache;
    pokedex: Record<string, Pokemon>;
};

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });

    const cache = new Cache(5 * 60 * 1000);

    return {
        rl,
        commands: getCommands(),
        pokeAPI: new PokeAPI(cache),
        nextLocationsURL: null,
        prevLocationsURL: null,
        cache,
        pokedex: {},
    };
}