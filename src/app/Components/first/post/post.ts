import { ChangeDetectorRef, Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { PostI } from '../../../Interfaces/PostI';
import { PostPreviewDirective } from '../../../Directives/PostPreviewDirective';
import { PostsService } from '../../../services/postservice';

@Component({
  selector: 'app-post',
  imports: [PostPreviewDirective],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class Post implements OnChanges,OnInit {
private postsService = inject(PostsService);
private cdr = inject(ChangeDetectorRef);
  posts: PostI[] =[]

  @Input() post: PostI = {
    title: '',
    desc: '',
    img: '',
    date: '',
    category: ''
  };
ngOnInit(): void {
    this.postsService.getAllPosts().subscribe({
      next: (data) => {
        this.posts = data; 
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Initial network fetch broken:', err)
    });
  }
ngOnChanges(changes: SimpleChanges): void {
  if (!changes["post"].firstChange) {
    
    this.postsService.addNewPost(this.post).subscribe({
      next: (savedPostFromServer) => {
        this.posts = [...this.posts, savedPostFromServer];
        console.log('Post successfully saved to server database:', savedPostFromServer);
      },
      error: (err) => {
        console.error('The server rejected or failed to receive the post:', err);
      }
    });

    }
  }
}