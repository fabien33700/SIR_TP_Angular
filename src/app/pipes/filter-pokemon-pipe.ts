import { Pipe, PipeTransform } from '@angular/core';
import { Pokemon } from '../model/pokemon';

@Pipe({
  name: 'filterPokemon',
})
export class FilterPokemonPipe implements PipeTransform {
  transform(value: Pokemon[], searchTerm?: string): Pokemon[] {
    if (!searchTerm) {
      return value;
    }
    return value.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()))
  }
}
