import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

/**
 * 정렬 기본 DTO
 * @example sort=createdAt-desc,title-asc
 */
export abstract class BaseSortDto {
    @ApiPropertyOptional({
        description: "정렬 (예: createdAt-desc, title-asc)",
    })
    @IsOptional()
    @IsString()
    sort?: string;
}
