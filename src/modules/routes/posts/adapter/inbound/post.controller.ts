/* NestJS */
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    Inject,
} from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";

/* Abstracts */
import { BaseInboundAdapter } from "#common/base/adapter/base-inbound.adapter";
import { IdParamDto } from "#common/base/dto";

/* DTOs */
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import { FindPostsDto } from "./dto/find-posts.dto";

/* Domain */
import { Post as PostModel } from "../../domain/post.model";

/* Inbound Ports */
import { FindPostInboundPort } from "../../port/inbound/find-post.inbound-port";
import { CreatePostInboundPort } from "../../port/inbound/create-post.inbound-port";
import {
    UpdatePostInboundPort,
    UpdatePostInput,
} from "../../port/inbound/update-post.inbound-port";
import { DeletePostInboundPort } from "../../port/inbound/delete-post.inbound-port";

/* Constants */
import {
    CREATE_POST_INBOUND_PORT,
    FIND_POST_INBOUND_PORT,
    UPDATE_POST_INBOUND_PORT,
    DELETE_POST_INBOUND_PORT,
    POST_RESPONSE_CODE_PREFIX,
} from "../../constants/post.constant";

/* Response */
import { PostsResponse } from "../../post.response";

@ApiTags("Posts")
@Controller("posts")
export class PostController extends BaseInboundAdapter<
    PostModel,
    CreatePostDto,
    UpdatePostInput
> {
    constructor(
        @Inject(FIND_POST_INBOUND_PORT)
        protected readonly findInboundPort: FindPostInboundPort,
        @Inject(CREATE_POST_INBOUND_PORT)
        protected readonly createInboundPort: CreatePostInboundPort,
        @Inject(UPDATE_POST_INBOUND_PORT)
        protected readonly updateInboundPort: UpdatePostInboundPort,
        @Inject(DELETE_POST_INBOUND_PORT)
        protected readonly deleteInboundPort: DeletePostInboundPort,
        protected readonly postsResponse: PostsResponse,
    ) {
        super(postsResponse, POST_RESPONSE_CODE_PREFIX);
    }

    @Get()
    @ApiOperation({ summary: "게시글 목록 조회" })
    findAllPosts(@Query() query: FindPostsDto) {
        return super.findAll({
            query,
            select: { id: true, title: true, author: true, createdAt: true },
        });
    }

    @Get(":id")
    @ApiOperation({ summary: "게시글 상세 조회" })
    findOnePost(@Param() { id }: IdParamDto) {
        return super.findOne({ where: { id } });
    }

    @Post()
    @ApiOperation({ summary: "게시글 생성" })
    createPost(@Body() createPostDto: CreatePostDto) {
        return super.create(createPostDto);
    }

    @Patch(":id")
    @ApiOperation({ summary: "게시글 수정" })
    updatePost(
        @Param() { id }: IdParamDto,
        @Body() updatePostDto: UpdatePostDto,
    ) {
        return super.update({ id, ...updatePostDto });
    }

    @Delete(":id")
    @ApiOperation({ summary: "게시글 삭제" })
    removePost(@Param() { id }: IdParamDto) {
        return super.delete(id);
    }
}
