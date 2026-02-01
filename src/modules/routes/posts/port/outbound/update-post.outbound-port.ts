/* Abstracts */
import { BaseUpdateOutboundPort } from "#common/base/port/base-outbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

export interface UpdatePostOutboundPort extends BaseUpdateOutboundPort<Post> {}
