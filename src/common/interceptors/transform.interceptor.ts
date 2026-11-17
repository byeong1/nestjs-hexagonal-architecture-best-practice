import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Response } from "express";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { RESPONSE_MESSAGE_KEY } from "#common/base/response/response.constants";
import { CustomLogger } from "#common/logger/custom-logger.service";

/**
 * 표준 응답 포맷 인터페이스
 */
export interface TransformedResponse<T> {
    success: boolean;
    statusCode?: number;
    message?: string;
    data: T;
}

/**
 * 이미 포맷팅된 응답인지 확인
 */
function isAlreadyFormatted(data: any): boolean {
    return (
        data !== null &&
        typeof data === "object" &&
        "success" in data &&
        "statusCode" in data &&
        "message" in data
    );
}

/**
 * TransformInterceptor - 응답 데이터 변환 인터셉터
 *
 * 모든 HTTP 응답을 표준 포맷으로 래핑합니다.
 * 이미 포맷팅된 응답은 그대로 반환합니다.
 * @ResponseMessage가 있으면 { success, statusCode, message, data }
 * 출력 형식: { success: true, data: ... }
 */
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
    T,
    TransformedResponse<T> | T
> {
    constructor(
        private readonly logger: CustomLogger,
        private readonly reflector: Reflector,
    ) {
        this.logger.setContext(TransformInterceptor.name);
    }

    intercept(
        context: ExecutionContext,
        next: CallHandler<T>,
    ): Observable<TransformedResponse<T> | T> {
        const message = this.reflector.get<string | undefined>(
            RESPONSE_MESSAGE_KEY,
            context.getHandler(),
        );

        return next.handle().pipe(
            map((data) => {
                // 이미 포맷팅된 응답은 그대로 반환
                if (isAlreadyFormatted(data)) {
                    this.logger.debug("Response already formatted, passing through");
                    return data;
                }

                if (message) {
                    const { statusCode } = context
                        .switchToHttp()
                        .getResponse<Response>();
                    this.logger.debug(
                        "Response transformed with response message",
                    );
                    return { success: true, statusCode, message, data };
                }

                this.logger.debug("Response transformed to standard format");
                return {
                    success: true,
                    data,
                };
            }),
        );
    }
}
