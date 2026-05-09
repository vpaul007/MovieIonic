import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FavouriteService } from '../services/favourite-service';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class FavouritesPage {

  favourites: any[] = [];
  movieService: any;

  constructor(private favService: FavouriteService) {}

  ngOnInit() {
  this.favourites = this.favService.getFavourites();
}
  ionViewWillEnter() {
    this.favourites = this.favService.getFavourites();
    console.log('FAVOURITES:', this.favourites); // DEBUG
  }
  loadFavourites() {
  const stored = localStorage.getItem('favouriteMovies');
  const favIds = stored ? JSON.parse(stored) : [];

  this.favourites = [];

  favIds.forEach((fav: any) => {
    this.movieService.getMovieDetails(fav.id).subscribe((movie: any) => {
      this.favourites.push(movie);
    });
  });
}
}
