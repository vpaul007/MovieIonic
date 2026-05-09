import { Component } from '@angular/core';
//import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import { MovieService } from '../services/movie-service';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule, JsonPipe } from '@angular/common'; //added
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ IonicModule, FormsModule, JsonPipe, CommonModule, RouterModule],
})
export class HomePage {
   movies: any[] = [];
  isFav: boolean = false;
  searchTerm: any;
  //results: any;
  results: any[] = [];
  constructor(private movieService: MovieService, private router: Router) {}
  ngOnInit() {
  this.movieService.getTrending().subscribe((res: any) => {
    console.log(res);
    this.results = res.results.slice(0, 5);
    
   
  });
  }
  goToFav() {
    console.log('CLICKED HEART');
    this.router.navigateByUrl('/favourites');
    //this.router.navigate(['/favourites']);
  
}

//Search
  search() {
    if (!this.searchTerm) return;

    this.movieService.searchMovies(this.searchTerm).subscribe({
      next: (res: any) => {
        this.results = res.results;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
openMovie(movie: any) {
  this.router.navigate(['/moviedetail', movie.id]);
}
 
}