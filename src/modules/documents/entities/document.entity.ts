import { ApiProperty } from "@nestjs/swagger";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { DocumentChunk } from "./document-chunk.entity.js";


@Entity('documents')
export class Document {
    @ApiProperty()
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column()
    title: string

    @Column({ type: 'text', nullable: true })
    sourceUrl: string

    @Column({ default: 'PENDING' })
    status: 'PENDING' | 'INDEXED' | 'FAILED'

    @Column({ type: 'jsonb', default: {} })
    metadata: Record<string, any>

    @OneToMany(() => DocumentChunk, (chunk) => chunk.document, { cascade: true })
    chunks: DocumentChunk[]
}