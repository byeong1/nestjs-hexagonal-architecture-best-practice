/* Abstracts */
import { BaseFindOutboundPort } from "#common/base/port/base-outbound.port";

/* Domain */
import { Post } from "../../domain/post.model";

export interface FindPostOutboundPort extends BaseFindOutboundPort<Post> {}
