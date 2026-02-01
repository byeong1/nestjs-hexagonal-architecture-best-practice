import {
    FindOptionsWhere,
    FindManyOptions,
    FindOneOptions,
    DeepPartial,
    ObjectLiteral,
} from "typeorm";

/**
 * 조회 Outbound Port 기본 인터페이스
 *
 * FindManyOptions 주요 옵션:
 * - select: 조회할 컬럼 지정
 * - where: 조건
 * - relations: 관계 로딩 (Eager Loading)
 * - order: 정렬
 * - skip, take: 페이지네이션
 * - withDeleted: 소프트 삭제된 엔티티 포함
 * - cache: 캐싱
 * - lock: 락 모드
 */
export interface BaseFindOutboundPort<T extends ObjectLiteral> {
    count(where?: FindOptionsWhere<T>): Promise<number>;
    findAll(options?: FindManyOptions<T>): Promise<T[]>;
    findOne(options: FindOneOptions<T>): Promise<T | null>;
}

/**
 * 생성 Outbound Port 기본 인터페이스
 */
export interface BaseCreateOutboundPort<T extends ObjectLiteral> {
    create(createDto: DeepPartial<T>): Promise<T>;
    createMany(createDtos: DeepPartial<T>[]): Promise<T[]>;
}

/**
 * 수정 Outbound Port 기본 인터페이스
 */
export interface BaseUpdateOutboundPort<T extends ObjectLiteral> {
    findOne(options: FindOneOptions<T>): Promise<T | null>;
    update(where: FindOptionsWhere<T>, updateDto: DeepPartial<T>): Promise<T | null>;
}

/**
 * 삭제 Outbound Port 기본 인터페이스
 */
export interface BaseDeleteOutboundPort<T extends ObjectLiteral> {
    findOne(options: FindOneOptions<T>): Promise<T | null>;
    delete(where: FindOptionsWhere<T>): Promise<T | null>;
    softDelete(where: FindOptionsWhere<T>): Promise<T | null>;
}

/**
 * 전체 CRUD Outbound Port 기본 인터페이스
 */
export interface BaseCrudOutboundPort<T extends ObjectLiteral>
    extends BaseFindOutboundPort<T>,
        BaseCreateOutboundPort<T>,
        BaseUpdateOutboundPort<T>,
        BaseDeleteOutboundPort<T> {}
