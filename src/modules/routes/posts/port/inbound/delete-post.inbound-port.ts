/* Abstracts */
import { BaseDeleteInboundPort } from "#common/base/port/base-inbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

export interface DeletePostInboundPort extends BaseDeleteInboundPort<Post> {}
