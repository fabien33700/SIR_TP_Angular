import { Component, inject, signal } from '@angular/core';
import { PokemonListService } from '../../services/pokemon-list.service';
import { Pokemon } from '../../model/pokemon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.html',
  styleUrl: './list-pokemons.css',
  imports: [FormsModule],
})
export class ListPokemons {
  private readonly pokemonService = inject(PokemonListService);

  readonly selectedPokemon = signal<Pokemon | null>(null);
  readonly pokemonsList = this.pokemonService.getAllPokemons();
}
