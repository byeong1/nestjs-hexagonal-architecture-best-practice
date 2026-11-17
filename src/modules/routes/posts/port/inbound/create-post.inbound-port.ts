/* Result */
import { PostResult } from "./post.result";

export interface CreatePostCommand {
    title: string;
    content: string;
    author?: string;
    isPublished?: boolean;
}

export interface CreatePostInboundPort {
    create(command: CreatePostCommand): Promise<PostResult>;
}
