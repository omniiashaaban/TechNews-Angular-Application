import { Component } from '@angular/core';
import { Post } from "../../Components/first/post/post";

@Component({
  selector: 'app-posts',
  imports: [Post],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {}
