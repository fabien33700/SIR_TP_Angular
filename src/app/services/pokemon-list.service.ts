import { inject, Injectable, signal } from '@angular/core';
import { Pokemon } from '../model/pokemon';
import { HttpClient } from '@angular/common/http';

interface ApiResponse {
  results: ApiResult[]
}

interface ApiResult {
  name: string
  url: string
}

@Injectable({
  providedIn: 'root',
})
export class PokemonListService {
  private readonly http = inject(HttpClient)
  private readonly pokemons = signal<Pokemon[]>([]);

  constructor() {
    this.fetchPokemons()
  }

  private getIdFromUrl(url: string): number {
    // https://pokeapi.co/api/v2/pokemon/2/
    const parts = url.split('/');
    return Number.parseInt(parts[parts.length - 2])
  }

  private fetchPokemons(): void {
    const url = 'https://pokeapi.co/api/v2/pokemon?limit=10000&offset=0';
    this.http.get<ApiResponse>(url)
    .subscribe(response => {
      const pokemons: Pokemon[] = response.results.map((result) => {
        return {
          name: result.name,
          id: this.getIdFromUrl(result.url),
        }
      })
      this.pokemons.set(pokemons);
    })

  }

  getAllPokemons() {
    return this.pokemons.asReadonly();
  }
}
