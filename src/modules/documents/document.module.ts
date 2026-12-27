import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Document } from "./entities/document.entity.js";
import { DocumentChunk } from "./entities/document-chunk.entity.js";
import { DocumentService } from "./document.service.js";

@Module({
    imports: [TypeOrmModule.forFeature([Document, DocumentChunk])],
    providers: [DocumentService],
    exports: [DocumentService]
})

export class DocumentsModule { }