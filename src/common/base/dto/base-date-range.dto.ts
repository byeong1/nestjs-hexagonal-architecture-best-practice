import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsDateString } from "class-validator";

/**
 * 날짜 범위 기본 DTO
 */
export abstract class BaseDateRangeDto {
    @ApiPropertyOptional({ description: "시작 날짜 (ISO 8601)" })
    @IsOptional()
    @IsDateString()
    startDate?: string;

    @ApiPropertyOptional({ description: "종료 날짜 (ISO 8601)" })
    @IsOptional()
    @IsDateString()
    endDate?: string;
}
