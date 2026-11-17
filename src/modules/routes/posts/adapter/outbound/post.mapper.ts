/* Typeorm */
import { DeepPartial } from "typeorm";

/* Domain */
import { Post } from "../../domain/post";

/* Orm */
import { PostOrmEntity } from "./post.orm.entity";

export const PostMapper = {
    toDomain(row: PostOrmEntity): Post {
        return Post.restore({
            id: row.id,
            title: row.title,
            content: row.content,
            author: row.author ?? null,
            viewCount: row.viewCount,
            isPublished: row.isPublished,
            createdAt: row.createdAt ?? null,
            updatedAt: row.updatedAt ?? null,
            deletedAt: row.deletedAt ?? null,
        });
    },

    toPersistence(post: Post): DeepPartial<PostOrmEntity> {
        const snapshot = post.toSnapshot();

        return {
            ...(snapshot.id !== null ? { id: snapshot.id } : {}),
            title: snapshot.title,
            content: snapshot.content,
            author: snapshot.author,
            viewCount: snapshot.viewCount,
            isPublished: snapshot.isPublished,
        };
    },
};
