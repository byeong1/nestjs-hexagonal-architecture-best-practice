import { Injectable, Inject } from "@nestjs/common";

/* Abstracts */
import { BaseUpdateApplication } from "#common/base/application/base-update.application";

/* Inbound Port */
import {
    UpdatePostInboundPort,
    UpdatePostInput,
} from "../port/inbound/update-post.inbound-port";

/* Outbound Port */
import { UpdatePostOutboundPort } from "../port/outbound/update-post.outbound-port";

/* Domain */
import { Post } from "../domain/post.model";

/* Constants */
import {
    UPDATE_POST_OUTBOUND_PORT,
    POST_RESPONSE_CODE_PREFIX,
} from "../constants/post.constant";

@Injectable()
export class UpdatePostApplication
    extends BaseUpdateApplication<Post, UpdatePostInput>
    implements UpdatePostInboundPort
{
    constructor(
        @Inject(UPDATE_POST_OUTBOUND_PORT)
        outboundPort: UpdatePostOutboundPort,
    ) {
        super(outboundPort, POST_RESPONSE_CODE_PREFIX);
    }
}
