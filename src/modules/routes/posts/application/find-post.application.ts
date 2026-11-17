/* Inbound Port */
import {
    FindPostInboundPort,
    FindPostsQuery,
} from "../port/inbound/find-post.inbound-port";
import { PostListResult, PostResult } from "../port/inbound/post.result";

/* Outbound Port */
import { PostRepositoryPort } from "../port/outbound/post.repository.port";

/* Domain */
import { PostNotFoundError } from "../domain/post.errors";

/* Mapper */
import { PostResultMapper } from "./post-result.mapper";

/* Constants */
import {
    DEFAULT_LIMIT,
    DEFAULT_PAGE,
    DEFAULT_SORT,
} from "../constants/post.constant";

export class FindPostApplication implements FindPostInboundPort {
    constructor(private readonly postRepository: PostRepositoryPort) {}

    async findOne(id: number): Promise<PostResult> {
        const post = await this.postRepository.findById(id);
        if (!post) throw new PostNotFoundError(id);
        return PostResultMapper.toResult(post);
    }

    async findAll(query: FindPostsQuery): Promise<PostListResult> {
        const { items, total } = await this.postRepository.search({
            page: query.page ?? DEFAULT_PAGE,
            limit: query.limit ?? DEFAULT_LIMIT,
            sort: query.sort?.length ? query.sort : DEFAULT_SORT,
            title: query.title,
            author: query.author,
            createdFrom: query.createdFrom,
            createdTo: query.createdTo,
            includeDeleted: query.includeDeleted ?? false,
        });
        return {
            items: items.map((post) => PostResultMapper.toSummary(post)),
            count: total,
        };
    }
}
