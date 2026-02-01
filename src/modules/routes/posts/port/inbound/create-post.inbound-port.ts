/* Abstracts */
import { BaseCreateInboundPort } from "#common/base/port/base-inbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

/* DTO */
import { CreatePostDto } from "../../adapter/inbound/dto/create-post.dto";

export interface CreatePostInboundPort
    extends BaseCreateInboundPort<Post, CreatePostDto> {}
