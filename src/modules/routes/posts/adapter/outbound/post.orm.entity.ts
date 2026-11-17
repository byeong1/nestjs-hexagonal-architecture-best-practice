import { Entity, Column } from "typeorm";
import { BaseOrmEntity } from "#common/persistence/base.orm.entity";

@Entity("posts")
export class PostOrmEntity extends BaseOrmEntity {
    @Column({ length: 200 })
    title: string;

    @Column({ type: "text" })
    content: string;

    @Column({ type: "varchar", length: 100, nullable: true })
    author: string | null;

    @Column({ default: 0 })
    viewCount: number;

    @Column({ default: true })
    isPublished: boolean;
}
