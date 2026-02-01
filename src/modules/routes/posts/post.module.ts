import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";

/* Controller (Inbound Adapter) */
import { PostController } from "./adapter/inbound/post.controller";

/* Application Module */
import { PostApplicationModule } from "./application/post-application.module";

/* Response */
import { PostsResponse } from "./post.response";

/* Middlewares */
import { PostMiddleware } from "./middlewares/post.middleware";

@Module({
    imports: [PostApplicationModule],
    controllers: [PostController],
    providers: [PostsResponse],
})
export class PostModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(PostMiddleware).forRoutes(PostController);
    }
}
