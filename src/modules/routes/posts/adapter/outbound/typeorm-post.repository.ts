import { Injectable } from "@nestjs/common";

/* Typeorm */
import {
    Between,
    DataSource,
    FindOptionsOrder,
    FindOptionsWhere,
    LessThanOrEqual,
    Like,
    MoreThanOrEqual,
    Repository,
} from "typeorm";

/* Domain */
import { Post } from "../../domain/post";
import { PostSort } from "../../domain/post-sort";

/* Port */
import {
    PostPage,
    PostRepositoryPort,
    PostSearchCriteria,
} from "../../port/outbound/post.repository.port";

/* Orm */
import { PostOrmEntity } from "./post.orm.entity";
import { PostMapper } from "./post.mapper";

@Injectable()
export class TypeOrmPostRepository implements PostRepositoryPort {
    private readonly repository: Repository<PostOrmEntity>;

    constructor(dataSource: DataSource) {
        this.repository = dataSource.getRepository(PostOrmEntity);
    }

    async findById(id: number): Promise<Post | null> {
        const row = await this.repository.findOne({ where: { id } });

        return row ? PostMapper.toDomain(row) : null;
    }

    async search(criteria: PostSearchCriteria): Promise<PostPage> {
        const [rows, total] = await this.repository.findAndCount({
            where: this.buildWhere(criteria),
            order: this.buildOrder(criteria.sort),
            skip: (criteria.page - 1) * criteria.limit,
            take: criteria.limit,
            withDeleted: criteria.includeDeleted,
        });

        return { items: rows.map((row) => PostMapper.toDomain(row)), total };
    }

    async save(post: Post): Promise<Post> {
        const saved = await this.repository.save(
            PostMapper.toPersistence(post),
        );
        const reloaded = await this.repository.findOneOrFail({
            where: { id: saved.id },
        });

        return PostMapper.toDomain(reloaded);
    }

    async softDelete(id: number): Promise<void> {
        await this.repository.softDelete({ id });
    }

    private buildWhere(
        criteria: PostSearchCriteria,
    ): FindOptionsWhere<PostOrmEntity> {
        const where: FindOptionsWhere<PostOrmEntity> = {};
        const { title, author, createdFrom, createdTo } = criteria;

        if (title) where.title = Like(`%${title}%`);
        if (author) where.author = Like(`%${author}%`);

        if (createdFrom && createdTo) {
            where.createdAt = Between(createdFrom, createdTo);
        } else if (createdFrom) {
            where.createdAt = MoreThanOrEqual(createdFrom);
        } else if (createdTo) {
            where.createdAt = LessThanOrEqual(createdTo);
        }

        return where;
    }

    private buildOrder(sorts: PostSort[]): FindOptionsOrder<PostOrmEntity> {
        const order: FindOptionsOrder<PostOrmEntity> = {};

        for (const sort of sorts) {
            order[sort.field] = sort.direction === "asc" ? "ASC" : "DESC";
        }

        return order;
    }
}
