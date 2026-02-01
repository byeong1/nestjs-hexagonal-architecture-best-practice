import {
    DataSource,
    Repository,
    EntityTarget,
    FindOptionsWhere,
    FindManyOptions,
    FindOneOptions,
    DeepPartial,
    ObjectLiteral,
} from "typeorm";
import { BaseCrudOutboundPort } from "../port/base-outbound.port";

/**
 * Outbound Adapter(Repository) 기본 클래스
 * BaseCrudOutboundPort 인터페이스를 구현하여 일관된 메서드 시그니처 보장
 *
 * 조회 옵션:
 * - select: 조회할 컬럼 지정 { id: true, title: true }
 * - where: 조건 { id: 1 }
 * - relations: 관계 로딩 { author: true } 또는 ["author", "comments"]
 * - order: 정렬 { createdAt: "DESC" }
 * - skip, take: 페이지네이션
 * - withDeleted: 소프트 삭제된 엔티티 포함
 * - cache: 캐싱 설정
 * - lock: 비관적 락 { mode: "pessimistic_write" }
 */
export abstract class BaseOutboundAdapter<T extends ObjectLiteral>
    implements BaseCrudOutboundPort<T> {
    protected readonly repository: Repository<T>;

    constructor(
        protected readonly dataSource: DataSource,
        entity: EntityTarget<T>,
    ) {
        this.repository = this.dataSource.getRepository(entity);
    }

    async count(where: FindOptionsWhere<T> = {}): Promise<number> {
        return this.repository.count({ where });
    }

    async findAll(options: FindManyOptions<T> = {}): Promise<T[]> {
        return this.repository.find(options);
    }

    /**
     * 단일 엔티티 조회
     * @example findOne({ where: { id: 1 }, select: { id: true, title: true }, relations: { author: true } })
     */
    async findOne(options: FindOneOptions<T>): Promise<T | null> {
        return this.repository.findOne(options);
    }

    async create(createDto: DeepPartial<T>): Promise<T> {
        const entity = this.repository.create(createDto);
        return this.repository.save(entity);
    }

    async createMany(createDtos: DeepPartial<T>[]): Promise<T[]> {
        const entities = this.repository.create(createDtos);
        return this.repository.save(entities);
    }

    async update(
        where: FindOptionsWhere<T>,
        updateDto: DeepPartial<T>,
    ): Promise<T | null> {
        await this.repository.update(where, updateDto as any);
        return this.findOne(where);
    }

    async delete(where: FindOptionsWhere<T>): Promise<T | null> {
        const entity = await this.findOne(where);
        if (entity) {
            await this.repository.delete(where);
        }
        return entity;
    }

    async softDelete(where: FindOptionsWhere<T>): Promise<T | null> {
        const entity = await this.findOne(where);
        if (entity) {
            await this.repository.softDelete(where);
        }
        return entity;
    }
}
