import { IsOptional, IsInt, Min } from "class-validator";
import { Type } from "class-transformer";

/**
 * 페이지네이션 기본 DTO
 */
export abstract class BasePaginationDto {
    /** 페이지 번호 */
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page?: number = 1;

    /** 페이지당 항목 수 */
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit?: number = 10;
}
