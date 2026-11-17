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

/* Abstracts */
import { IdParamDto } from "#common/base/dto";
import { ResponseMessage } from "#common/base/response/response-message.decorator";
import { RESPONSE_MESSAGE } from "#common/base/response/response.constants";

/* DTOs */
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import { FindPostsDto } from "./dto/find-posts.dto";

/* Mapper */
import { PostRequestMapper } from "./post-request.mapper";

/* Inbound Ports */
import { FindPostInboundPort } from "../../port/inbound/find-post.inbound-port";
import { CreatePostInboundPort } from "../../port/inbound/create-post.inbound-port";
import { UpdatePostInboundPort } from "../../port/inbound/update-post.inbound-port";
import { DeletePostInboundPort } from "../../port/inbound/delete-post.inbound-port";

/* Constants */
import {
    CREATE_POST_INBOUND_PORT,
    FIND_POST_INBOUND_PORT,
    UPDATE_POST_INBOUND_PORT,
    DELETE_POST_INBOUND_PORT,
} from "../../constants/post.constant";

@Controller("posts")
export class PostController {
    constructor(
        @Inject(FIND_POST_INBOUND_PORT)
        private readonly findPostPort: FindPostInboundPort,
        @Inject(CREATE_POST_INBOUND_PORT)
        private readonly createPostPort: CreatePostInboundPort,
        @Inject(UPDATE_POST_INBOUND_PORT)
        private readonly updatePostPort: UpdatePostInboundPort,
        @Inject(DELETE_POST_INBOUND_PORT)
        private readonly deletePostPort: DeletePostInboundPort,
    ) {}

    /** 게시글 목록 조회 */
    @Get()
    @ResponseMessage(RESPONSE_MESSAGE.FIND_ALL)
    findAllPosts(@Query() query: FindPostsDto) {
        return this.findPostPort.findAll(PostRequestMapper.toFindQuery(query));
    }

    /** 게시글 상세 조회 */
    @Get(":id")
    @ResponseMessage(RESPONSE_MESSAGE.FIND_ONE)
    findOnePost(@Param() { id }: IdParamDto) {
        return this.findPostPort.findOne(id);
    }

    /** 게시글 생성 */
    @Post()
    @ResponseMessage(RESPONSE_MESSAGE.CREATE)
    createPost(@Body() createPostDto: CreatePostDto) {
        return this.createPostPort.create(
            PostRequestMapper.toCreateCommand(createPostDto),
        );
    }

    /** 게시글 수정 */
    @Patch(":id")
    @ResponseMessage(RESPONSE_MESSAGE.UPDATE)
    updatePost(
        @Param() { id }: IdParamDto,
        @Body() updatePostDto: UpdatePostDto,
    ) {
        return this.updatePostPort.update(
            PostRequestMapper.toUpdateCommand(id, updatePostDto),
        );
    }

    /** 게시글 삭제 */
    @Delete(":id")
    @ResponseMessage(RESPONSE_MESSAGE.DELETE)
    removePost(@Param() { id }: IdParamDto) {
        return this.deletePostPort.delete(id);
    }
}
