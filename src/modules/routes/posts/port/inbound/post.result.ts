/** 게시글 상세 결과 (단일 조회, 생성, 수정, 삭제) */
export interface PostResult {
    id: number | null;
    title: string;
    content: string;
    author: string | null;
    viewCount: number;
    isPublished: boolean;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
}

/** 목록 조회용 게시글 요약 */
export interface PostSummaryResult {
    id: number | null;
    title: string;
    author: string | null;
    createdAt: Date | null;
}

/** 목록 조회 결과 */
export interface PostListResult {
    items: PostSummaryResult[];
    count: number;
}
