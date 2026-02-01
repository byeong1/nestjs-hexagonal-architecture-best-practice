import { Injectable, Inject } from "@nestjs/common";

/* Abstracts */
import { BaseCreateApplication } from "#common/base/application/base-create.application";

/* Inbound Port */
import { CreatePostInboundPort } from "../port/inbound/create-post.inbound-port";

/* Outbound Port */
import { CreatePostOutboundPort } from "../port/outbound/create-post.outbound-port";

/* Domain */
import { Post } from "../domain/post.model";

/* DTO */
import { CreatePostDto } from "../adapter/inbound/dto/create-post.dto";

/* Constants */
import {
    CREATE_POST_OUTBOUND_PORT,
    POST_RESPONSE_CODE_PREFIX,
} from "../constants/post.constant";

@Injectable()
export class CreatePostApplication
    extends BaseCreateApplication<Post, CreatePostDto>
    implements CreatePostInboundPort
{
    constructor(
        @Inject(CREATE_POST_OUTBOUND_PORT)
        outboundPort: CreatePostOutboundPort,
    ) {
        super(outboundPort, POST_RESPONSE_CODE_PREFIX);
    }
}
