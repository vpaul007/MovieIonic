import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavouriteService {

  favourites: any[] = [];

  constructor() {

    // Load saved favourites from localStorage
    const saved = localStorage.getItem('favourites');

    if (saved) {
      this.favourites = JSON.parse(saved);
    }

  }

  // Save to localStorage
  saveFavourites() {
    localStorage.setItem(
      'favourites',
      JSON.stringify(this.favourites)
    );
  }

  // Add favourite
  addFavourite(movie: any) {

    const exists = this.favourites.some(
      m => m.id === movie.id
    );

    if (!exists) {
      this.favourites.push(movie);

      this.saveFavourites();
    }
  }

  // Remove favourite
  removeFavourite(id: number) {

    this.favourites = this.favourites.filter(
      movie => movie.id !== id
    );

    this.saveFavourites();
  }

  // Check favourite
  isFavourite(movie: any): boolean {

    if (!movie) return false;

    return this.favourites.some(
      m => m.id === movie.id
    );
  }

  // Get all favourites
  getFavourites() {
    return this.favourites;
  }

  // Toggle favourite
  toggleFavourite(movie: any) {

    if (this.isFavourite(movie)) {
      this.removeFavourite(movie.id);
    } else {
      this.addFavourite(movie);
    }
  }

}