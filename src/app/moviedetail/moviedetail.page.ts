import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { MovieService } from '../services/movie-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FavouriteService } from '../services/favourite-service';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { homeOutline, heartOutline } from 'ionicons/icons';



@Component({
  selector: 'app-moviedetail',
  templateUrl: './moviedetail.page.html',
  styleUrls: ['./moviedetail.page.scss'],
  standalone: true,
  imports: [ CommonModule, FormsModule, IonicModule]
})
export class MoviedetailPage implements OnInit {
  FavouriteService: any;
  movie: any;
  isFav = false;
  movieId: string | undefined; //added
  cast: any[] = [];
  crew: any[] = [];
  private apiKey = '9b58a38ff1c38f7ae2f5e6640a58cad8';
  constructor(private movieservice: MovieService, private route: ActivatedRoute,
    private router: Router,
    private favService: FavouriteService,
    private http: HttpClient) {
      addIcons({
    'home-outline': homeOutline,
    'heart-outline': heartOutline
  });
     }

 ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  console.log('Movie ID:', id);

  if (id) {
    this.movieId = id;
    this.getMovieDetails();
    this.getCredits();
  }

  if (this.movie) {
    this.isFav = this.favService.isFavourite(this.movie);
  }
}
  checkFavourite() {
     this.isFav = this.favService.isFavourite(this.movie);
  }

  toggleFavourite() {
  this.favService.toggleFavourite(this.movie);
  this.isFav = this.favService.isFavourite(this.movie);
}

  goHome() {
    this.router.navigateByUrl('/home');
  }

    goFavourites() {
    this.router.navigateByUrl('/favourites');
  }
  getMovieDetails() {
  this.http.get(
    `https://api.themoviedb.org/3/movie/${this.movieId}?api_key=${this.apiKey}`
  ).subscribe((data: any) => {

    this.movie = data;

    console.log('MOVIE DETAILS:', this.movie);

    this.checkFavourite();

  });
}
  getCredits() {
    this.http.get(
      `https://api.themoviedb.org/3/movie/${this.movieId}/credits?api_key=${this.apiKey}`
    ).subscribe((data: any) => {
      this.cast = data.cast;
      this.crew = data.crew;
    });
  }

isFavourite(movie: any) {
  if (!movie || !movie.id) {
    return false;
  }
  return this.favService.isFavourite(movie);
}

addToFavourites() {
  if (!this.movie) return;

  const favMovie = {
    id: this.movie.id,
    title: this.movie.title,
    poster_path: this.movie.poster_path // ✅ IMPORTANT
  };

  this.favService.addFavourite(favMovie);
}
 goToFav() {
    this.router.navigate(['/favourites']);
  }

  //Remove Movie
removeFromFavourites() {
  if (!this.movie) return;

  this.favService.removeFavourite(this.movie.id);

  this.isFav = false;
}
openPerson(personId: number) {

  console.log('Opening person:', personId);

  this.router.navigate(['/persondetail', personId]);

}

}
