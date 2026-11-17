/* Inbound Port */
import { DeletePostInboundPort } from "../port/inbound/delete-post.inbound-port";
import { PostResult } from "../port/inbound/post.result";

/* Outbound Port */
import { PostRepositoryPort } from "../port/outbound/post.repository.port";

/* Domain */
import { PostNotFoundError } from "../domain/post.errors";

/* Mapper */
import { PostResultMapper } from "./post-result.mapper";

export class DeletePostApplication implements DeletePostInboundPort {
    constructor(private readonly postRepository: PostRepositoryPort) {}

    async delete(id: number): Promise<PostResult> {
        const post = await this.postRepository.findById(id);
        if (!post) throw new PostNotFoundError(id);
        await this.postRepository.softDelete(id);
        return PostResultMapper.toResult(post);
    }
}
