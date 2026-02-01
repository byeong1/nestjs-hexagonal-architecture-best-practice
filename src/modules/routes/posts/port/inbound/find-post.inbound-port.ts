/* Abstracts */
import { BaseFindInboundPort } from "#common/base/port/base-inbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

export interface FindPostInboundPort extends BaseFindInboundPort<Post> {}
