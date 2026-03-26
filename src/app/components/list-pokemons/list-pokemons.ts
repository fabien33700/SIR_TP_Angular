import { Component, inject, signal } from '@angular/core';
import { PokemonListService } from '../../services/pokemon-list.service';
import { FormsModule } from '@angular/forms';
import { FilterPokemonPipe } from '../../pipes/filter-pokemon-pipe';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.html',
  styleUrl: './list-pokemons.css',
  imports: [FormsModule, FilterPokemonPipe],
})
export class ListPokemons {
  private readonly pokemonService = inject(PokemonListService);

  readonly pokemons = this.pokemonService.getAllPokemons();
  readonly searchTerm = signal('');
}
