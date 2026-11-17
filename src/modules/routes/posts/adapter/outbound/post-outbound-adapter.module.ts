import { Module } from "@nestjs/common";

/* Repository */
import { TypeOrmPostRepository } from "./typeorm-post.repository";

/* Constants */
import { POST_REPOSITORY_OUTBOUND_PORT } from "../../constants/post.constant";

@Module({
    providers: [{ provide: POST_REPOSITORY_OUTBOUND_PORT, useClass: TypeOrmPostRepository }],
    exports: [POST_REPOSITORY_OUTBOUND_PORT],
})
export class PostOutboundAdapterModule {}
