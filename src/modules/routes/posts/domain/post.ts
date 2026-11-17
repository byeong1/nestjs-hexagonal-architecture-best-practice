import { InvalidPostError } from "./post.errors";

export interface PostProps {
    id: number | null;
    title: string;
    content: string;
    author: string | null;
    viewCount: number;
    isPublished: boolean;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
}

export interface CreatePostParams {
    title: string;
    content: string;
    author?: string | null;
    isPublished?: boolean;
}

export interface UpdatePostParams {
    title?: string;
    content?: string;
    author?: string | null;
    isPublished?: boolean;
}

export class Post {
    static readonly TITLE_MAX_LENGTH = 200;
    static readonly AUTHOR_MAX_LENGTH = 100;

    private constructor(private readonly props: PostProps) {}

    /** 새 게시글. id/날짜는 null, viewCount 0, isPublished 기본 true, author 기본 null. 검증 실패 시 InvalidPostError */
    static create(params: CreatePostParams): Post {
        Post.validateTitle(params.title);
        Post.validateContent(params.content);
        const author = params.author ?? null;
        Post.validateAuthor(author);

        return new Post({
            id: null,
            title: params.title,
            content: params.content,
            author,
            viewCount: 0,
            isPublished: params.isPublished ?? true,
            createdAt: null,
            updatedAt: null,
            deletedAt: null,
        });
    }

    /** 저장소에서 복원. 검증하지 않고 props를 얕은 복사해서 보관 */
    static restore(props: PostProps): Post {
        return new Post({ ...props });
    }

    /** undefined 필드는 무시, 정의된 필드만 검증 후 반영. 검증 실패 시 InvalidPostError, 이때 상태는 바뀌지 않음 */
    update(params: UpdatePostParams): void {
        if (params.title !== undefined) {
            Post.validateTitle(params.title);
        }
        if (params.content !== undefined) {
            Post.validateContent(params.content);
        }
        if (params.author !== undefined) {
            Post.validateAuthor(params.author);
        }

        if (params.title !== undefined) {
            this.props.title = params.title;
        }
        if (params.content !== undefined) {
            this.props.content = params.content;
        }
        if (params.author !== undefined) {
            this.props.author = params.author;
        }
        if (params.isPublished !== undefined) {
            this.props.isPublished = params.isPublished;
        }
    }

    get id(): number | null {
        return this.props.id;
    }

    get title(): string {
        return this.props.title;
    }

    get content(): string {
        return this.props.content;
    }

    get author(): string | null {
        return this.props.author;
    }

    get viewCount(): number {
        return this.props.viewCount;
    }

    get isPublished(): boolean {
        return this.props.isPublished;
    }

    get createdAt(): Date | null {
        return this.props.createdAt;
    }

    get updatedAt(): Date | null {
        return this.props.updatedAt;
    }

    get deletedAt(): Date | null {
        return this.props.deletedAt;
    }

    get isDeleted(): boolean {
        return this.props.deletedAt !== null;
    }

    /** props의 얕은 복사본 */
    toSnapshot(): PostProps {
        return { ...this.props };
    }

    private static validateTitle(title: string): void {
        if (title.trim().length === 0) {
            throw new InvalidPostError("제목은 비어 있을 수 없습니다.");
        }
        if (title.length > Post.TITLE_MAX_LENGTH) {
            throw new InvalidPostError(`제목은 ${Post.TITLE_MAX_LENGTH}자 이하여야 합니다.`);
        }
    }

    private static validateContent(content: string): void {
        if (content.trim().length === 0) {
            throw new InvalidPostError("내용은 비어 있을 수 없습니다.");
        }
    }

    private static validateAuthor(author: string | null): void {
        if (author !== null && author.length > Post.AUTHOR_MAX_LENGTH) {
            throw new InvalidPostError(`작성자는 ${Post.AUTHOR_MAX_LENGTH}자 이하여야 합니다.`);
        }
    }
}
