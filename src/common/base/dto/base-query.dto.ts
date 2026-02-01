import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsInt, Min, IsString, IsDateString, IsBoolean } from "class-validator";
import { Type, Transform } from "class-transformer";

/**
 * 기본 조회 DTO (페이지네이션 + 정렬 + 날짜범위 + 삭제여부)
 */
export abstract class BaseQueryDto {
    /* Pagination */
    @ApiPropertyOptional({ description: "페이지 번호", default: 1 })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page?: number = 1;

    @ApiPropertyOptional({ description: "페이지당 항목 수", default: 10 })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit?: number = 10;

    /* Sort */
    @ApiPropertyOptional({
        description: "정렬 (예: createdAt-desc, title-asc)",
    })
    @IsOptional()
    @IsString()
    sort?: string;

    /* Date Range */
    @ApiPropertyOptional({ description: "시작 날짜 (ISO 8601)" })
    @IsOptional()
    @IsDateString()
    startDate?: string;

    @ApiPropertyOptional({ description: "종료 날짜 (ISO 8601)" })
    @IsOptional()
    @IsDateString()
    endDate?: string;

    /* Soft Delete */
    @ApiPropertyOptional({
        description: "삭제된 데이터 포함 여부",
        default: false,
    })
    @IsOptional()
    @Transform(({ value }) => value === "true" || value === true)
    @IsBoolean()
    isDeleted?: boolean = false;
}
