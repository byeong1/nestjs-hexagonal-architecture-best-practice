import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { CustomLogger } from "#common/logger/custom-logger.service";

/**
 * 표준 응답 포맷 인터페이스
 */
export interface TransformedResponse<T> {
    success: boolean;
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
 * 이미 포맷팅된 응답(BaseInboundAdapter)은 그대로 반환합니다.
 * 출력 형식: { success: true, data: ... }
 */
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
    T,
    TransformedResponse<T> | T
> {
    constructor(private readonly logger: CustomLogger) {
        this.logger.setContext(TransformInterceptor.name);
    }

    intercept(
        context: ExecutionContext,
        next: CallHandler<T>,
    ): Observable<TransformedResponse<T> | T> {
        return next.handle().pipe(
            map((data) => {
                // 이미 포맷팅된 응답은 그대로 반환
                if (isAlreadyFormatted(data)) {
                    this.logger.debug("Response already formatted, passing through");
                    return data;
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
