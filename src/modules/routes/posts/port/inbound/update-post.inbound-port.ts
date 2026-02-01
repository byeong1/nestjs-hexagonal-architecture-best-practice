/* Abstracts */
import { BaseUpdateInboundPort } from "#common/base/port/base-inbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

/* DTO */
import { UpdatePostDto } from "../../adapter/inbound/dto/update-post.dto";

export type UpdatePostInput = { id: number } & UpdatePostDto;

export interface UpdatePostInboundPort
    extends BaseUpdateInboundPort<Post, UpdatePostInput> {}
