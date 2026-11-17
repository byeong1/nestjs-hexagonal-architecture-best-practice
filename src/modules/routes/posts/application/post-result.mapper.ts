/* Domain */
import { Post } from "../domain/post";

/* Port */
import { PostResult, PostSummaryResult } from "../port/inbound/post.result";

/** 도메인 Post → application 출력 모델 */
export const PostResultMapper = {
    toResult: (post: Post): PostResult => ({
        id: post.id,
        title: post.title,
        content: post.content,
        author: post.author,
        viewCount: post.viewCount,
        isPublished: post.isPublished,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
        deletedAt: post.deletedAt,
    }),
    toSummary: (post: Post): PostSummaryResult => ({
        id: post.id,
        title: post.title,
        author: post.author,
        createdAt: post.createdAt,
    }),
};
