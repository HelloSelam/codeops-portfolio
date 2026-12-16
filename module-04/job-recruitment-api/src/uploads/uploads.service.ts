import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { readFile } from 'fs/promises';
import { Upload } from './entities/upload.entity.js';

@Injectable()
export class UploadsService {
  private uploads: Upload[] = [];

  create(
    file: Express.Multer.File,
    userId: string,
  ): Upload {
    const upload: Upload = {
      id: randomUUID(),
      userId,
      originalName: file.originalname,
      fileName: file.filename,
      filePath: file.path,
      mimeType: file.mimetype,
      size: file.size,
      uploadedAt: new Date(),
    };

    this.uploads.push(upload);

    return upload;
  }

  findByUser(userId: string): Upload[] {
    return this.uploads.filter(
      (upload) => upload.userId === userId,
    );
  }

  findOwnedFile(id: string, userId: string): Upload {
    const upload = this.uploads.find(
      (item) => item.id === id,
    );

    if (!upload) {
      throw new NotFoundException('File not found');
    }

    if (upload.userId !== userId) {
      throw new ForbiddenException(
        'You cannot access this file',
      );
    }

    return upload;
  }

  async readOwnedFile(
    id: string,
    userId: string,
  ): Promise<Buffer> {
    const upload = this.findOwnedFile(id, userId);

    return readFile(upload.filePath);
  }
}