import {
    IsString,
    IsNotEmpty,
    MaxLength,
    IsOptional,
    IsBoolean,
} from "class-validator";

export class CreatePostDto {
    /** 게시글 제목 */
    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    title: string;

    /** 게시글 내용 */
    @IsString()
    @IsNotEmpty()
    content: string;

    /** 작성자 */
    @IsString()
    @IsOptional()
    @MaxLength(100)
    author?: string;

    /** 게시 여부 */
    @IsBoolean()
    @IsOptional()
    isPublished?: boolean;
}
