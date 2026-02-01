import { FindOptionsWhere, FindOptionsOrder, ObjectLiteral } from "typeorm";
import { ExceptionFactory } from "#common/exceptions/exception.factory";
import { BaseFindOutboundPort } from "../port/base-outbound.port";
import {
    IFindResult,
    IFindAllParams,
    IFindOneParams,
} from "../port/base-inbound.port";
import { BaseApplication } from "./base.application";

/**
 * 조회 Application 기본 클래스
 */
export abstract class BaseFindApplication<
    T extends ObjectLiteral,
> extends BaseApplication {
    constructor(
        protected readonly outboundPort: BaseFindOutboundPort<T>,
        RESPONSE_CODE_PREFIX: string,
    ) {
        super(RESPONSE_CODE_PREFIX);
    }

    async findAll({
        where = {} as FindOptionsWhere<T>,
        query = {},
        select,
        relations,
    }: IFindAllParams<T> = {}): Promise<IFindResult<T>> {
        const { skip, take } = this.getPagination(query);
        const order = this.getOrderBy(query) as FindOptionsOrder<T>;
        const finalWhere = this.buildBaseWhere<T>(query, where);

        const [items, count] = await Promise.all([
            this.outboundPort.findAll({
                where: finalWhere,
                order,
                skip,
                take,
                select,
                relations,
            }),
            this.outboundPort.count(finalWhere),
        ]);

        return { items, count };
    }

    async findOne({
        where,
        select,
        relations,
    }: IFindOneParams<T>): Promise<T> {
        const entity = await this.outboundPort.findOne({
            where,
            select,
            relations,
        });

        if (!entity) {
            throw ExceptionFactory.notFound(
                this.RESPONSE_CODE_PREFIX,
                `일치하는 조건의 데이터가 없습니다. [${JSON.stringify(where)}]`,
            );
        }

        return entity;
    }
}
