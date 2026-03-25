import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputPokemonId } from './components/input-pokemon-id/input-pokemon-id';
import { ListPokemons } from './components/list-pokemons/list-pokemons';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [FormsModule, InputPokemonId, ListPokemons],
  styleUrl: './app.css',
})
export class App {}
