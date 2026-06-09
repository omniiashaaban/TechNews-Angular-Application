import { Component } from '@angular/core';
import { Post} from './post/post';
import { Form } from './form/form';
import { PostI } from '../../Interfaces/PostI';
@Component({
  selector: 'app-first',
  imports: [Post, Form],
  templateUrl: './first.html',
  styleUrl: './first.css',
})
export class First {
  post: PostI={
    title: '',
    desc: '',
    img: '',
    date: '',
    category:""
  }

  AddPost(post: any) {
    this.post=post;
  }
}
