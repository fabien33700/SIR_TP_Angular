import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form, FormField, min } from '@angular/forms/signals';

@Component({
  selector: 'app-input-pokemon-id',
  imports: [FormsModule, FormField],
  templateUrl: './input-pokemon-id.html',
  styleUrl: './input-pokemon-id.css',
})
export class InputPokemonId {
  readonly formModel = signal({
    pokemonId: 1,
  });
  readonly form = form(this.formModel, (path) => {
    min(path.pokemonId, 1);
  });
}
