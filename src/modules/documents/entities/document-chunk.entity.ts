import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Document } from './document.entity.js';

@Entity('document_chunks')
export class DocumentChunk {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'text' })
    content: string;

    @Column({ type: 'int' })
    chunkIndex: number;

    @Column({ type: 'text', nullable: true })
    embedding: string;

    @Column({ type: 'uuid' })
    documentId: string;

    @ManyToOne(() => Document, (doc) => doc.chunks, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'documentId' })
    document: Document;
}
