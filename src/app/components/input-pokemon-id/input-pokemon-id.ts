import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-pokemon-id',
  imports: [FormsModule],
  templateUrl: './input-pokemon-id.html',
  styleUrl: './input-pokemon-id.css',
})
export class InputPokemonId {
  readonly pokemonId = signal(1);
}
