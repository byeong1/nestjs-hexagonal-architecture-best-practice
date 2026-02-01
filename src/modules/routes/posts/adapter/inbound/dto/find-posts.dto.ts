import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";
import { BaseQueryDto } from "#common/base/dto";

export class FindPostsDto extends BaseQueryDto {
    @ApiPropertyOptional({ description: "제목 검색" })
    @IsOptional()
    @IsString()
    title?: string;

    @ApiPropertyOptional({ description: "작성자 검색" })
    @IsOptional()
    @IsString()
    author?: string;
}
