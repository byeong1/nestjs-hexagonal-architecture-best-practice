/* Domain */
import { PostSort } from "../../domain/post-sort";

/* Result */
import { PostListResult, PostResult } from "./post.result";

export interface FindPostsQuery {
    page?: number;
    limit?: number;
    sort?: PostSort[];
    title?: string;
    author?: string;
    createdFrom?: Date;
    createdTo?: Date;
    includeDeleted?: boolean;
}

export interface FindPostInboundPort {
    /** 없거나 삭제됐으면 PostNotFoundError */
    findOne(id: number): Promise<PostResult>;
    findAll(query: FindPostsQuery): Promise<PostListResult>;
}
