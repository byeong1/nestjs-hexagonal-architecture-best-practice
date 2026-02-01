import { Injectable, Inject } from "@nestjs/common";

/* Abstracts */
import { BaseDeleteApplication } from "#common/base/application/base-delete.application";

/* Inbound Port */
import { DeletePostInboundPort } from "../port/inbound/delete-post.inbound-port";

/* Outbound Port */
import { DeletePostOutboundPort } from "../port/outbound/delete-post.outbound-port";

/* Domain */
import { Post } from "../domain/post.model";

/* Constants */
import {
    DELETE_POST_OUTBOUND_PORT,
    POST_RESPONSE_CODE_PREFIX,
} from "../constants/post.constant";

@Injectable()
export class DeletePostApplication
    extends BaseDeleteApplication<Post>
    implements DeletePostInboundPort
{
    constructor(
        @Inject(DELETE_POST_OUTBOUND_PORT)
        outboundPort: DeletePostOutboundPort,
    ) {
        super(outboundPort, POST_RESPONSE_CODE_PREFIX);
    }
}
