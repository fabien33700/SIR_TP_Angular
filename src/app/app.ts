import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputPokemonId } from './components/input-pokemon-id/input-pokemon-id';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [FormsModule, InputPokemonId],
  styleUrl: './app.css',
})
export class App {}
