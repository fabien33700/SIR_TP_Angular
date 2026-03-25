import { Component, inject } from '@angular/core';
import { PokemonListService } from '../../services/pokemon-list.service';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.html',
  styleUrl: './list-pokemons.css',
})
export class ListPokemons {
  private readonly pokemonService = inject(PokemonListService);

  readonly pokemonsList = this.pokemonService.getAllPokemons();
}
