import { DomainError } from "#common/domain/domain.error";

export class PostNotFoundError extends DomainError {
    readonly kind = "NOT_FOUND" as const;
    readonly code = "POST_NOT_FOUND";

    constructor(readonly postId: number) {
        super(`일치하는 게시글이 없습니다. [id=${postId}]`);
    }
}

export class InvalidPostError extends DomainError {
    readonly kind = "INVALID" as const;
    readonly code = "POST_BAD_REQUEST";

    constructor(message: string) {
        super(message);
    }
}
