/* Result */
import { PostResult } from "./post.result";

export interface DeletePostInboundPort {
    /** soft delete. 삭제 직전 게시글 반환. 없거나 이미 삭제됐으면 PostNotFoundError */
    delete(id: number): Promise<PostResult>;
}
