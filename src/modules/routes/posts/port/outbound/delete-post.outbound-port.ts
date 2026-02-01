/* Abstracts */
import { BaseDeleteOutboundPort } from "#common/base/port/base-outbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

export interface DeletePostOutboundPort extends BaseDeleteOutboundPort<Post> {}
