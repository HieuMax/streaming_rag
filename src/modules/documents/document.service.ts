import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Document } from "./entities/document.entity.js";
import { Repository } from "typeorm";
import { DocumentChunk } from "./entities/document-chunk.entity.js";

@Injectable()
export class DocumentService {
    constructor(
        @InjectRepository(Document)
        private readonly docRepo: Repository<Document>,

        @InjectRepository(DocumentChunk)
        private readonly docChunkRepo: Repository<DocumentChunk>,
    ) { }

    async saveDocumentsWithChunks(
        title: string,
        chunks: { content: string, embedding: number[] }[],
    ) {
        const doc = this.docRepo.create({
            title,
            status: 'INDEXED',
            chunks: chunks.map((c, idx) => ({
                content: c.content,
                chunkIndex: idx,
                embedding: JSON.stringify(c.embedding),
            }))
        })

        return this.docRepo.save(doc)
    }


    async searchSimilarChunks(queryEmbedding: number[], limit = 5) {
        const vectorString = JSON.stringify(queryEmbedding);

        return this.docChunkRepo
            .createQueryBuilder('chunk')
            .select([
                'chunk.id',
                'chunk.content',
                'chunk.documentId',
            ])
            .addSelect(`1 - (chunk.embedding::vector <=> :queryVector::vector)`, 'similarity')
            .setParameter('queryVector', vectorString)
            .orderBy('chunk.embedding::vector <=> :queryVector::vector', 'ASC')
            .limit(limit)
            .getRawMany();
    }
}