import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  
  apiKey = '9b58a38ff1c38f7ae2f5e6640a58cad8';
  baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient, private storage:Storage) {
    this.init();
  }

  async init(){
    await this.storage.create();
  }

  async set(key: string, value:any ){
    await  this.storage.set(key, value);
  }

  async get(key: string){
    return await this.storage.get(key)
  }

  getTrending() {
    return this.http.get(`${this.baseUrl}/trending/movie/day?api_key=${this.apiKey}`);
  }
  
  //Movie Search
  searchMovies(query: string) {
  return this.http.get(
    `${this.baseUrl}/search/movie?api_key=${this.apiKey}&query=${query}`
  );
}

//Add to Favorite
getDetails(id: number) {
  return this.http.get(
    `${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&append_to_response=credits`
  );
}
}
