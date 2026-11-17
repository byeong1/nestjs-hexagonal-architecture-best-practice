import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";

/* Controller (Inbound Adapter) */
import { PostController } from "./adapter/inbound/post.controller";

/* Outbound Adapter Module */
import { PostOutboundAdapterModule } from "./adapter/outbound/post-outbound-adapter.module";

/* Applications */
import { FindPostApplication } from "./application/find-post.application";
import { CreatePostApplication } from "./application/create-post.application";
import { UpdatePostApplication } from "./application/update-post.application";
import { DeletePostApplication } from "./application/delete-post.application";

/* Outbound Port */
import { PostRepositoryPort } from "./port/outbound/post.repository.port";

/* Constants */
import {
    FIND_POST_INBOUND_PORT,
    CREATE_POST_INBOUND_PORT,
    UPDATE_POST_INBOUND_PORT,
    DELETE_POST_INBOUND_PORT,
    POST_REPOSITORY_OUTBOUND_PORT,
} from "./constants/post.constant";

/* Middlewares */
import { PostMiddleware } from "./middlewares/post.middleware";

/**
 * posts 기능의 조립 지점 (composition root)
 * inbound port 토큰에 application 구현을, outbound port 토큰에 adapter 구현을 연결한다.
 * application 구현은 useFactory로 생성하며 outbound port 구현을 주입한다.
 */
@Module({
    imports: [PostOutboundAdapterModule],
    controllers: [PostController],
    providers: [
        {
            provide: FIND_POST_INBOUND_PORT,
            useFactory: (postRepository: PostRepositoryPort) =>
                new FindPostApplication(postRepository),
            inject: [POST_REPOSITORY_OUTBOUND_PORT],
        },
        {
            provide: CREATE_POST_INBOUND_PORT,
            useFactory: (postRepository: PostRepositoryPort) =>
                new CreatePostApplication(postRepository),
            inject: [POST_REPOSITORY_OUTBOUND_PORT],
        },
        {
            provide: UPDATE_POST_INBOUND_PORT,
            useFactory: (postRepository: PostRepositoryPort) =>
                new UpdatePostApplication(postRepository),
            inject: [POST_REPOSITORY_OUTBOUND_PORT],
        },
        {
            provide: DELETE_POST_INBOUND_PORT,
            useFactory: (postRepository: PostRepositoryPort) =>
                new DeletePostApplication(postRepository),
            inject: [POST_REPOSITORY_OUTBOUND_PORT],
        },
    ],
})
export class PostModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(PostMiddleware).forRoutes(PostController);
    }
}
