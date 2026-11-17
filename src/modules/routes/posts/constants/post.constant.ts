import type { PostSort, PostSortField } from "../domain/post-sort";

/* Inbounds */
export const CREATE_POST_INBOUND_PORT = Symbol("CreatePostInboundPort");
export const FIND_POST_INBOUND_PORT = Symbol("FindPostInboundPort");
export const UPDATE_POST_INBOUND_PORT = Symbol("UpdatePostInboundPort");
export const DELETE_POST_INBOUND_PORT = Symbol("DeletePostInboundPort");

/* Outbounds */
export const POST_REPOSITORY_OUTBOUND_PORT = Symbol(
    "PostRepositoryOutboundPort",
);

/* Find Defaults */
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const DEFAULT_SORT: PostSort[] = [
    { field: "createdAt", direction: "desc" },
];

/* Sort */
export const ALLOWED_SORT_FIELDS: readonly PostSortField[] = [
    "createdAt",
    "updatedAt",
    "title",
    "viewCount",
];
