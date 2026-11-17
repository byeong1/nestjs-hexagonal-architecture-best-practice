/* Inbound Port */
import {
    UpdatePostCommand,
    UpdatePostInboundPort,
} from "../port/inbound/update-post.inbound-port";
import { PostResult } from "../port/inbound/post.result";

/* Outbound Port */
import { PostRepositoryPort } from "../port/outbound/post.repository.port";

/* Domain */
import { PostNotFoundError } from "../domain/post.errors";

/* Mapper */
import { PostResultMapper } from "./post-result.mapper";

export class UpdatePostApplication implements UpdatePostInboundPort {
    constructor(private readonly postRepository: PostRepositoryPort) {}

    async update({ id, ...changes }: UpdatePostCommand): Promise<PostResult> {
        const post = await this.postRepository.findById(id);
        if (!post) throw new PostNotFoundError(id);
        post.update(changes);
        return PostResultMapper.toResult(await this.postRepository.save(post));
    }
}
