import { IsOptional, IsInt, Min, IsString, IsDateString, IsBoolean } from "class-validator";
import { Type, Transform } from "class-transformer";

/**
 * 기본 조회 DTO (페이지네이션 + 정렬 + 날짜범위 + 삭제여부)
 */
export abstract class BaseQueryDto {
    /* Pagination */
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

    /* Sort */
    /** 정렬 (예: createdAt-desc, title-asc) */
    @IsOptional()
    @IsString()
    sort?: string;

    /* Date Range */
    /** 시작 날짜 (ISO 8601) */
    @IsOptional()
    @IsDateString()
    startDate?: string;

    /** 종료 날짜 (ISO 8601) */
    @IsOptional()
    @IsDateString()
    endDate?: string;

    /* Soft Delete */
    /** 삭제된 데이터 포함 여부 */
    @IsOptional()
    @Transform(({ value }) => value === "true" || value === true)
    @IsBoolean()
    isDeleted?: boolean = false;
}
