import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsBoolean } from "class-validator";
import { Transform } from "class-transformer";

/**
 * Soft Delete 조회 기본 DTO
 */
export abstract class BaseSoftDeleteDto {
    @ApiPropertyOptional({
        description: "삭제된 데이터 포함 여부",
        default: false,
    })
    @IsOptional()
    @Transform(({ value }) => value === "true" || value === true)
    @IsBoolean()
    isDeleted?: boolean = false;
}
