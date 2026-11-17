/* Inbound Port */
import {
    CreatePostCommand,
    CreatePostInboundPort,
} from "../port/inbound/create-post.inbound-port";
import { PostResult } from "../port/inbound/post.result";

/* Outbound Port */
import { PostRepositoryPort } from "../port/outbound/post.repository.port";

/* Domain */
import { Post } from "../domain/post";

/* Mapper */
import { PostResultMapper } from "./post-result.mapper";

export class CreatePostApplication implements CreatePostInboundPort {
    constructor(private readonly postRepository: PostRepositoryPort) {}

    async create(command: CreatePostCommand): Promise<PostResult> {
        return PostResultMapper.toResult(
            await this.postRepository.save(Post.create(command)),
        );
    }
}
