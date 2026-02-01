import { Module } from "@nestjs/common";

/* Modules */
import { PostOutboundAdapterModule } from "../adapter/outbound/post-outbound-adapter.module";

/* Applications */
import { FindPostApplication } from "./find-post.application";
import { CreatePostApplication } from "./create-post.application";
import { UpdatePostApplication } from "./update-post.application";
import { DeletePostApplication } from "./delete-post.application";

/* Constants */
import {
    FIND_POST_INBOUND_PORT,
    CREATE_POST_INBOUND_PORT,
    UPDATE_POST_INBOUND_PORT,
    DELETE_POST_INBOUND_PORT,
} from "../constants/post.constant";

@Module({
    imports: [PostOutboundAdapterModule],
    providers: [
        { provide: FIND_POST_INBOUND_PORT, useClass: FindPostApplication },
        { provide: CREATE_POST_INBOUND_PORT, useClass: CreatePostApplication },
        { provide: UPDATE_POST_INBOUND_PORT, useClass: UpdatePostApplication },
        { provide: DELETE_POST_INBOUND_PORT, useClass: DeletePostApplication },
    ],
    exports: [
        FIND_POST_INBOUND_PORT,
        CREATE_POST_INBOUND_PORT,
        UPDATE_POST_INBOUND_PORT,
        DELETE_POST_INBOUND_PORT,
    ],
})
export class PostApplicationModule {}
