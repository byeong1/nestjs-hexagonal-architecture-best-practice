/* Domain */
import { Post } from "../../domain/post";
import { PostSort } from "../../domain/post-sort";

export interface PostSearchCriteria {
    page: number; // 1부터
    limit: number;
    sort: PostSort[]; // application이 기본값을 채워서 항상 1개 이상
    title?: string; // 부분 일치
    author?: string; // 부분 일치
    createdFrom?: Date; // createdAt >= createdFrom
    createdTo?: Date; // createdAt <= createdTo
    includeDeleted: boolean;
}

export interface PostPage {
    items: Post[];
    total: number;
}

export interface PostRepositoryPort {
    /** 삭제되지 않은 게시글만 */
    findById(id: number): Promise<Post | null>;
    search(criteria: PostSearchCriteria): Promise<PostPage>;
    /** id가 null이면 생성, 있으면 수정. 저장 후 상태(id, 날짜 포함)로 반환 */
    save(post: Post): Promise<Post>;
    softDelete(id: number): Promise<void>;
}
