import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ListPokemons } from './components/list-pokemons/list-pokemons';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [FormsModule, ListPokemons],
  styleUrl: './app.css',
})
export class App {}
