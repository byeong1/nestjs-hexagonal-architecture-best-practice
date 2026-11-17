import { HttpStatus } from "@nestjs/common";
import type { DomainErrorKind } from "#common/domain/domain.error";

export const EXCEPTION_TYPE = {
    NOT_FOUND: {
        status: HttpStatus.NOT_FOUND,
        suffix: "NOT_FOUND",
    },
    DUPLICATE: {
        status: HttpStatus.CONFLICT,
        suffix: "DUPLICATE",
    },
    BAD_REQUEST: {
        status: HttpStatus.BAD_REQUEST,
        suffix: "BAD_REQUEST",
    },
    UNAUTHORIZED: {
        status: HttpStatus.UNAUTHORIZED,
        suffix: "UNAUTHORIZED",
    },
    FORBIDDEN: {
        status: HttpStatus.FORBIDDEN,
        suffix: "FORBIDDEN",
    },
    INTERNAL_SERVER_ERROR: {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        suffix: "INTERNAL_SERVER_ERROR",
    },
};

/* 도메인 예외 종류 → HTTP 상태 코드 */
export const DOMAIN_ERROR_STATUS: Record<DomainErrorKind, number> = {
    NOT_FOUND: EXCEPTION_TYPE.NOT_FOUND.status,
    INVALID: EXCEPTION_TYPE.BAD_REQUEST.status,
    CONFLICT: EXCEPTION_TYPE.DUPLICATE.status,
};
