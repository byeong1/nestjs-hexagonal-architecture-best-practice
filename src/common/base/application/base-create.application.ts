import { ObjectLiteral, DeepPartial } from "typeorm";
import { BaseCreateOutboundPort } from "../port/base-outbound.port";
import { BaseApplication } from "./base.application";

/**
 * 생성 Application 기본 클래스
 */
export abstract class BaseCreateApplication<
    T extends ObjectLiteral,
    TInput,
> extends BaseApplication {
    constructor(
        protected readonly outboundPort: BaseCreateOutboundPort<T>,
        RESPONSE_CODE_PREFIX: string,
    ) {
        super(RESPONSE_CODE_PREFIX);
    }

    /**
     * Input을 Entity 생성 DTO로 변환 (자식 클래스에서 오버라이드 가능)
     */
    protected toCreateDto(input: TInput): DeepPartial<T> {
        return input as unknown as DeepPartial<T>;
    }

    async create(input: TInput): Promise<T> {
        const createDto = this.toCreateDto(input);
        return this.outboundPort.create(createDto);
    }
}
