import { Type } from "class-transformer";
import { IsInt, Min } from "class-validator";

/**
 * 단일 ID 파라미터 기본 DTO
 * @example GET /users/:id
 */
export abstract class BaseIdParamDto {
    @Type(() => Number)
    @IsInt()
    @Min(1)
    id: number;
}

/**
 * 상위-하위 관계 ID 파라미터 기본 DTO
 * @example GET /users/:parentId/posts/:id
 */
export abstract class BaseParentIdParamDto {
    @Type(() => Number)
    @IsInt()
    @Min(1)
    parentId: number;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    id: number;
}

/**
 * 직접 사용 가능한 ID 파라미터 DTO
 */
export class IdParamDto extends BaseIdParamDto {}

/**
 * 직접 사용 가능한 상위-하위 관계 ID 파라미터 DTO
 */
export class ParentIdParamDto extends BaseParentIdParamDto {}
