import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private myHttp = inject(HttpClient);
  
  private URL: string = 'http://localhost:3000/posts';

  getAllPosts(): Observable<any[]> {
    return this.myHttp.get<any[]>(this.URL);
  }

  addNewPost(post: any): Observable<any> {
    return this.myHttp.post<any>(this.URL, post);
  }
}