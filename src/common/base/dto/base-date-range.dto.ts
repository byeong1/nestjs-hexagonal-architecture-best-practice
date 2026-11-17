import { IsOptional, IsDateString } from "class-validator";

/**
 * 날짜 범위 기본 DTO
 */
export abstract class BaseDateRangeDto {
    /** 시작 날짜 (ISO 8601) */
    @IsOptional()
    @IsDateString()
    startDate?: string;

    /** 종료 날짜 (ISO 8601) */
    @IsOptional()
    @IsDateString()
    endDate?: string;
}
