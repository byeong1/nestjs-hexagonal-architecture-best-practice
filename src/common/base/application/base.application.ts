import {
    Between,
    IsNull,
    Like,
    FindOptionsWhere,
    ObjectLiteral,
} from "typeorm";

export interface IQueryParams {
    page?: number;
    limit?: number;
    sort?: string;
    startDate?: string;
    endDate?: string;
    isDeleted?: boolean;
}

export interface IPagination {
    skip: number;
    take: number;
}

/**
 * Application(Service) 기본 클래스
 * 공통 유틸리티 메서드 제공
 */
export abstract class BaseApplication {
    constructor(protected readonly RESPONSE_CODE_PREFIX: string) {}

    // ==================== 유틸리티 메서드 ====================

    protected getPagination(query: IQueryParams): IPagination {
        const page = query?.page || 1;
        const limit = query?.limit || 10;
        return {
            skip: (page - 1) * limit,
            take: limit,
        };
    }

    protected getOrderBy(query: IQueryParams): Record<string, "ASC" | "DESC"> {
        if (!query?.sort) {
            return { createdAt: "DESC" };
        }

        const sortArray = query.sort.split(",");
        const order: Record<string, "ASC" | "DESC"> = {};

        for (const sortField of sortArray) {
            const [field, direction] = sortField.trim().split("-");
            if (
                field &&
                direction &&
                ["asc", "desc"].includes(direction.toLowerCase())
            ) {
                order[field] = direction.toUpperCase() as "ASC" | "DESC";
            }
        }

        return Object.keys(order).length > 0 ? order : { createdAt: "DESC" };
    }

    protected buildBaseWhere<T extends ObjectLiteral>(
        query: IQueryParams,
        where: FindOptionsWhere<T> = {} as FindOptionsWhere<T>,
    ): FindOptionsWhere<T> {
        const result = { ...where } as any;

        if (query?.startDate && query?.endDate) {
            result.createdAt = Between(query.startDate, query.endDate);
        }

        if (!query?.isDeleted) {
            result.deletedAt = IsNull();
        }

        return result as FindOptionsWhere<T>;
    }

    protected addLikeCondition<T extends ObjectLiteral>(
        where: FindOptionsWhere<T>,
        field: keyof T,
        value?: string,
    ): FindOptionsWhere<T> {
        if (value) {
            (where as any)[field] = Like(`%${value}%`);
        }
        return where;
    }
}
