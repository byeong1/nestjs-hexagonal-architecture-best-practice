/* Abstracts */
import { BaseCreateOutboundPort } from "#common/base/port/base-outbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

export interface CreatePostOutboundPort extends BaseCreateOutboundPort<Post> {}
