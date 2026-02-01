import { Entity, Column } from "typeorm";
import { BaseEntity } from "#common/base/entity";

@Entity("posts")
export class Post extends BaseEntity {
    @Column({ length: 200 })
    title: string;

    @Column({ type: "text" })
    content: string;

    @Column({ length: 100, nullable: true })
    author: string;

    @Column({ default: 0 })
    viewCount: number;

    @Column({ default: true })
    isPublished: boolean;
}
