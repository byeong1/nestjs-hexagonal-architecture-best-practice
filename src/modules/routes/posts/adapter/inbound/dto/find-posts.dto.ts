import { IsOptional, IsString } from "class-validator";
import { BaseQueryDto } from "#common/base/dto";

export class FindPostsDto extends BaseQueryDto {
    /** 제목 검색 */
    @IsOptional()
    @IsString()
    title?: string;

    /** 작성자 검색 */
    @IsOptional()
    @IsString()
    author?: string;
}
