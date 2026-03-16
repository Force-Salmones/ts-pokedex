import { Cache } from "./pokecache.js"

export class PokeAPI{
    private static readonly baseURL = "http://pokeapi.co/api/v2";
    #cache: Cache<any>;
    constructor() {
      this.#cache = new Cache(100000);
    }

    async fetchLocations(pageURL: string = "https://pokeapi.co/api/v2/location-area/?offset=0&limit=20"){
        if (this.#cache.get(pageURL) !== undefined){
          return this.#cache.get(pageURL)!;
        } 
        const res = await fetch(pageURL, {
            method: "GET",
        });
        const resToBeCached = await res.json();
        this.#cache.add(pageURL,resToBeCached);

        return resToBeCached;
    }

    async fetchLocation(locationName: string){
        const pageURL = `https://pokeapi.co/api/v2/location-area/${locationName}/`;

        if (this.#cache.get(pageURL) !== undefined){
          return this.#cache.get(pageURL)!;
        } 
        const res = await fetch(pageURL, {
            method: "GET",
        });
        if (!res.ok){
          console.log("Invalid location name!");
          return null;
        }
        const resToBeCached = await res.json();
        this.#cache.add(pageURL,resToBeCached);

        return resToBeCached;
    }

}

export type ShallowLocations = {
    name: string,
    url: string,
}

export type Location = {
  encounter_method_rates: Array<{
    encounter_method: {
      name: string
      url: string
    }
    version_details: Array<{
      rate: number
      version: {
        name: string
        url: string
      }
    }>
  }>
  game_index: number
  id: number
  location: {
    name: string
    url: string
  }
  name: string
  names: Array<{
    language: {
      name: string
      url: string
    }
    name: string
  }>
  pokemon_encounters: Array<{
    pokemon: {
      name: string
      url: string
    }
    version_details: Array<{
      encounter_details: Array<{
        chance: number
        condition_values: Array<any>
        max_level: number
        method: {
          name: string
          url: string
        }
        min_level: number
      }>
      max_chance: number
      version: {
        name: string
        url: string
      }
    }>
  }>
}
