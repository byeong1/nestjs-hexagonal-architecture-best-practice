import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

/* Abstracts */
import { BaseOutboundAdapter } from "#common/base/adapter/base-outbound.adapter";

/* Domain */
import { Post } from "../../domain/post.model";

/* Outbound Ports */
import { FindPostOutboundPort } from "../../port/outbound/find-post.outbound-port";
import { CreatePostOutboundPort } from "../../port/outbound/create-post.outbound-port";
import { UpdatePostOutboundPort } from "../../port/outbound/update-post.outbound-port";
import { DeletePostOutboundPort } from "../../port/outbound/delete-post.outbound-port";

@Injectable()
export class PostRepository
    extends BaseOutboundAdapter<Post>
    implements
        FindPostOutboundPort,
        CreatePostOutboundPort,
        UpdatePostOutboundPort,
        DeletePostOutboundPort
{
    constructor(dataSource: DataSource) {
        super(dataSource, Post);
    }
}
