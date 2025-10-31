import { Injectable } from "@nestjs/common";

import { CreatePostDto } from "./dto/create-post.dto";
import { Post } from "./post.interface";

@Injectable()
export class PostsService {
  private posts: Post[] = [];
  private idCounter = 1;

  findAll() {
    return this.posts;
  }

  create(post: CreatePostDto) {
    const newPost = {
      id: this.idCounter++,
      title: post.title,
      content: post.content,
    };
    this.posts.push(newPost);
    return newPost;
  }
}
