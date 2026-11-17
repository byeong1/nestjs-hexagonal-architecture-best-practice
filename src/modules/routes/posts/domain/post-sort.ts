/** 게시글 정렬 기준 필드 */
export type PostSortField = "createdAt" | "updatedAt" | "title" | "viewCount";

/** 정렬 방향 */
export type SortDirection = "asc" | "desc";

/** 게시글 정렬 조건 */
export interface PostSort {
    field: PostSortField;
    direction: SortDirection;
}
