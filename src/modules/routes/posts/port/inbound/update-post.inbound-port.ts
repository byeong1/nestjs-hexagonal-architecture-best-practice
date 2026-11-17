/* Result */
import { PostResult } from "./post.result";

export interface UpdatePostCommand {
    id: number;
    title?: string;
    content?: string;
    author?: string;
    isPublished?: boolean;
}

export interface UpdatePostInboundPort {
    /** 없거나 삭제됐으면 PostNotFoundError */
    update(command: UpdatePostCommand): Promise<PostResult>;
}
