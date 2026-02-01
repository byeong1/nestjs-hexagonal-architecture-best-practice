import { Module } from "@nestjs/common";

/* Repository */
import { PostRepository } from "./post.repository";

/* Constants */
import {
    FIND_POST_OUTBOUND_PORT,
    CREATE_POST_OUTBOUND_PORT,
    UPDATE_POST_OUTBOUND_PORT,
    DELETE_POST_OUTBOUND_PORT,
} from "../../constants/post.constant";

@Module({
    providers: [
        { provide: FIND_POST_OUTBOUND_PORT, useClass: PostRepository },
        { provide: CREATE_POST_OUTBOUND_PORT, useClass: PostRepository },
        { provide: UPDATE_POST_OUTBOUND_PORT, useClass: PostRepository },
        { provide: DELETE_POST_OUTBOUND_PORT, useClass: PostRepository },
    ],
    exports: [
        FIND_POST_OUTBOUND_PORT,
        CREATE_POST_OUTBOUND_PORT,
        UPDATE_POST_OUTBOUND_PORT,
        DELETE_POST_OUTBOUND_PORT,
    ],
})
export class PostOutboundAdapterModule {}
