import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-persondetail',
  templateUrl: './persondetail.page.html',
  styleUrls: ['./persondetail.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class PersondetailPage implements OnInit {

  person: any;
  movies: any[] = [];

  private apiKey = '9b58a38ff1c38f7ae2f5e6640a58cad8';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.getPersonDetails(id);
      this.getPersonMovies(id);
    }
  }

  getPersonDetails(id: string) {

    this.http.get(
      `https://api.themoviedb.org/3/person/${id}?api_key=${this.apiKey}`
    ).subscribe((data: any) => {

      this.person = data;

      console.log(this.person);

    });
  }

  getPersonMovies(id: string) {

    this.http.get(
      `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${this.apiKey}`
    ).subscribe((data: any) => {

      this.movies = data.cast;

    });
}
}