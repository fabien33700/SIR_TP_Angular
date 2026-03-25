import { Injectable, signal } from '@angular/core';
import { Pokemon } from '../model/pokemon';

@Injectable({
  providedIn: 'root',
})
export class PokemonListService {
  private readonly pokemons = signal<Pokemon[]>([
    { id: 1,  name: "Bulbizarre" },
    { id: 2,  name: "Herbizarre" },
    { id: 3,  name: "Florizarre" },
    { id: 4,  name: "Salamèche" },
    { id: 5,  name: "Reptincel" },
    { id: 6,  name: "Dracaufeu" },
    { id: 7,  name: "Carapuce" },
    { id: 8,  name: "Carabaffe" },
    { id: 9,  name: "Tortank" },
    { id: 10, name: "Chenipan" },
    { id: 11, name: "Chrysacier" },
    { id: 12, name: "Papilusion" },
    { id: 13, name: "Aspicot" },
    { id: 14, name: "Coconfort" },
    { id: 15, name: "Dardargnan" }
  ]);

  getAllPokemons() {
    return this.pokemons.asReadonly()
  }

}
