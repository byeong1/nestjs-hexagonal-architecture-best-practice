import { FindOptionsWhere, ObjectLiteral } from "typeorm";
import { ExceptionFactory } from "#common/exceptions/exception.factory";
import { BaseDeleteOutboundPort } from "../port/base-outbound.port";
import { BaseApplication } from "./base.application";

/**
 * 삭제 Application 기본 클래스
 */
export abstract class BaseDeleteApplication<
    T extends ObjectLiteral,
> extends BaseApplication {
    constructor(
        protected readonly outboundPort: BaseDeleteOutboundPort<T>,
        RESPONSE_CODE_PREFIX: string,
        protected readonly hardDelete: boolean = false,
    ) {
        super(RESPONSE_CODE_PREFIX);
    }

    async delete(id: number): Promise<T> {
        const where = { id } as unknown as FindOptionsWhere<T>;

        const existing = await this.outboundPort.findOne({ where });

        if (!existing) {
            throw ExceptionFactory.notFound(
                this.RESPONSE_CODE_PREFIX,
                `일치하는 조건의 데이터가 없습니다. [${JSON.stringify(where)}]`,
            );
        }

        const deleted = this.hardDelete
            ? await this.outboundPort.delete(where)
            : await this.outboundPort.softDelete(where);

        if (!deleted) {
            throw ExceptionFactory.internalServerError(
                this.RESPONSE_CODE_PREFIX,
                `데이터 삭제 중 오류가 발생했습니다.`,
            );
        }

        return deleted;
    }
}
