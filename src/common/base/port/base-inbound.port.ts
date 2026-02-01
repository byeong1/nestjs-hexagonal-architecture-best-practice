import {
    FindOptionsWhere,
    FindOptionsSelect,
    FindOptionsRelations,
    ObjectLiteral,
} from "typeorm";
import { IQueryParams } from "../application/base.application";

/**
 * 조회 결과 인터페이스
 */
export interface IFindResult<T> {
    items: T[];
    count: number;
}

/**
 * findAll 파라미터 인터페이스
 */
export interface IFindAllParams<T extends ObjectLiteral> {
    where?: FindOptionsWhere<T>;
    query?: IQueryParams;
    select?: FindOptionsSelect<T>;
    relations?: FindOptionsRelations<T>;
}

/**
 * findOne 파라미터 인터페이스
 */
export interface IFindOneParams<T extends ObjectLiteral> {
    where: FindOptionsWhere<T>;
    select?: FindOptionsSelect<T>;
    relations?: FindOptionsRelations<T>;
}

/**
 * 조회 Inbound Port 기본 인터페이스
 */
export interface BaseFindInboundPort<T extends ObjectLiteral> {
    findAll(params?: IFindAllParams<T>): Promise<IFindResult<T>>;
    findOne(params: IFindOneParams<T>): Promise<T>;
}

/**
 * 생성 Inbound Port 기본 인터페이스
 */
export interface BaseCreateInboundPort<T, TInput> {
    create(input: TInput): Promise<T>;
}

/**
 * 수정 Inbound Port 기본 인터페이스
 */
export interface BaseUpdateInboundPort<T, TInput extends { id: number }> {
    update(input: TInput): Promise<T>;
}

/**
 * 삭제 Inbound Port 기본 인터페이스
 */
export interface BaseDeleteInboundPort<T> {
    delete(id: number): Promise<T>;
}

/**
 * 전체 CRUD Inbound Port 기본 인터페이스
 */
export interface BaseCrudInboundPort<
    T extends ObjectLiteral,
    TCreateInput = Partial<T>,
    TUpdateInput extends { id: number } = { id: number } & Partial<T>,
> extends BaseFindInboundPort<T>,
        BaseCreateInboundPort<T, TCreateInput>,
        BaseUpdateInboundPort<T, TUpdateInput>,
        BaseDeleteInboundPort<T> {}
