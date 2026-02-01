import { FindOptionsWhere, ObjectLiteral, DeepPartial } from "typeorm";
import { ExceptionFactory } from "#common/exceptions/exception.factory";
import { BaseUpdateOutboundPort } from "../port/base-outbound.port";
import { BaseApplication } from "./base.application";

/**
 * 수정 Application 기본 클래스
 */
export abstract class BaseUpdateApplication<
    T extends ObjectLiteral,
    TInput extends { id: number },
> extends BaseApplication {
    constructor(
        protected readonly outboundPort: BaseUpdateOutboundPort<T>,
        RESPONSE_CODE_PREFIX: string,
    ) {
        super(RESPONSE_CODE_PREFIX);
    }

    /**
     * Input을 Entity 수정 DTO로 변환 (자식 클래스에서 오버라이드 가능)
     */
    protected toUpdateDto(input: TInput): DeepPartial<T> {
        const { id, ...updateData } = input;
        return updateData as unknown as DeepPartial<T>;
    }

    async update(input: TInput): Promise<T> {
        const { id } = input;
        const where = { id } as unknown as FindOptionsWhere<T>;

        const existing = await this.outboundPort.findOne({ where });

        if (!existing) {
            throw ExceptionFactory.notFound(
                this.RESPONSE_CODE_PREFIX,
                `일치하는 조건의 데이터가 없습니다. [${JSON.stringify(where)}]`,
            );
        }

        const updateDto = this.toUpdateDto(input);
        const updated = await this.outboundPort.update(where, updateDto);

        if (!updated) {
            throw ExceptionFactory.internalServerError(
                this.RESPONSE_CODE_PREFIX,
                `데이터 수정 중 오류가 발생했습니다.`,
            );
        }

        return updated;
    }
}
