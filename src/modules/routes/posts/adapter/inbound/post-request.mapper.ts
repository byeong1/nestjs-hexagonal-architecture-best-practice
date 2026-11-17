/* DTOs */
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import { FindPostsDto } from "./dto/find-posts.dto";

/* Inbound Ports */
import { CreatePostCommand } from "../../port/inbound/create-post.inbound-port";
import { UpdatePostCommand } from "../../port/inbound/update-post.inbound-port";
import { FindPostsQuery } from "../../port/inbound/find-post.inbound-port";

/* Domain */
import { PostSort, PostSortField } from "../../domain/post-sort";

/* Constants */
import { ALLOWED_SORT_FIELDS } from "../../constants/post.constant";

export const PostRequestMapper = {
    toCreateCommand(dto: CreatePostDto): CreatePostCommand {
        return {
            title: dto.title,
            content: dto.content,
            author: dto.author,
            isPublished: dto.isPublished,
        };
    },

    toUpdateCommand(id: number, dto: UpdatePostDto): UpdatePostCommand {
        return {
            id,
            title: dto.title,
            content: dto.content,
            author: dto.author,
            isPublished: dto.isPublished,
        };
    },

    toFindQuery(dto: FindPostsDto): FindPostsQuery {
        const hasDateRange = Boolean(dto.startDate && dto.endDate);
        return {
            page: dto.page,
            limit: dto.limit,
            sort: PostRequestMapper.parseSort(dto.sort),
            title: dto.title,
            author: dto.author,
            createdFrom: hasDateRange ? new Date(dto.startDate!) : undefined,
            createdTo: hasDateRange ? new Date(dto.endDate!) : undefined,
            includeDeleted: dto.isDeleted ?? false,
        };
    },

    parseSort(sort?: string): PostSort[] {
        if (!sort) return [];

        const parsedSorts: PostSort[] = [];
        for (const entry of sort.split(",")) {
            const [field, direction, ...rest] = entry.trim().split("-");
            if (rest.length > 0 || !field || !direction) continue;

            const normalizedDirection = direction.trim().toLowerCase();
            const isAllowedField = ALLOWED_SORT_FIELDS.includes(
                field.trim() as PostSortField,
            );
            const isAllowedDirection =
                normalizedDirection === "asc" || normalizedDirection === "desc";
            if (!isAllowedField || !isAllowedDirection) continue;

            parsedSorts.push({
                field: field.trim() as PostSortField,
                direction: normalizedDirection,
            });
        }
        return parsedSorts;
    },
};
