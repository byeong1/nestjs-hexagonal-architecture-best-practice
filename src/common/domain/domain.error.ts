export type DomainErrorKind = "NOT_FOUND" | "INVALID" | "CONFLICT";

/**
 * 도메인 계층 예외의 기반 클래스 (프레임워크 의존 없음)
 * HTTP 상태 코드 변환은 inbound adapter(HttpExceptionFilter)가 담당한다.
 */
export abstract class DomainError extends Error {
    abstract readonly kind: DomainErrorKind;
    abstract readonly code: string;

    protected constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}
