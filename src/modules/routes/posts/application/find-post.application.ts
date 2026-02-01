import { Injectable, Inject } from "@nestjs/common";

/* Abstracts */
import { BaseFindApplication } from "#common/base/application/base-find.application";

/* Inbound Port */
import { FindPostInboundPort } from "../port/inbound/find-post.inbound-port";

/* Outbound Port */
import { FindPostOutboundPort } from "../port/outbound/find-post.outbound-port";

/* Domain */
import { Post } from "../domain/post.model";

/* Constants */
import {
    FIND_POST_OUTBOUND_PORT,
    POST_RESPONSE_CODE_PREFIX,
} from "../constants/post.constant";

@Injectable()
export class FindPostApplication
    extends BaseFindApplication<Post>
    implements FindPostInboundPort
{
    constructor(
        @Inject(FIND_POST_OUTBOUND_PORT)
        outboundPort: FindPostOutboundPort,
    ) {
        super(outboundPort, POST_RESPONSE_CODE_PREFIX);
    }
}
