import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Post,
  Req,
  Res,
  UploadedFile,
  UseInterceptors,
  StreamableFile,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { existsSync, mkdirSync } from 'fs';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import type { Response } from 'express';
import { UploadsService } from './uploads.service.js';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/entities/user.entity.js';

const uploadDirectory = './uploads/cvs';

if (!existsSync(uploadDirectory)) {
  mkdirSync(uploadDirectory, { recursive: true });
}

@Controller('uploads')
@Roles(UserRole.JOB_SEEKER)
export class UploadsController {
  constructor(
    private readonly uploadsService: UploadsService,
  ) {}

  @Post('cv')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: uploadDirectory,
        filename: (req, file, callback) => {
          const extension = extname(file.originalname).toLowerCase();
          callback(null, `${randomUUID()}${extension}`);
        },
      }),
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
      fileFilter: (req, file, callback) => {
        const allowedTypes = [
          'application/pdf',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ];

        const extension = extname(file.originalname).toLowerCase();

        const allowedExtensions = ['.pdf', '.docx'];

        if (
          !allowedTypes.includes(file.mimetype) ||
          !allowedExtensions.includes(extension)
        ) {
          return callback(
            new BadRequestException('Only PDF and DOCX files are allowed'),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  uploadCv(
    @UploadedFile() file: Express.Multer.File,
    @Req() request: AuthenticatedRequest,
  ) {
    if (!file) {
      throw new BadRequestException('Please upload a CV file');
    }

    const upload = this.uploadsService.create(
      file,
      request.user.userId,
    );

    return {
      message: 'CV uploaded successfully',
      file: {
        id: upload.id,
        originalName: upload.originalName,
        mimeType: upload.mimeType,
        size: upload.size,
        uploadedAt: upload.uploadedAt,
      },
    };
  }

  @Get('my')
  findMyUploads(@Req() request: AuthenticatedRequest) {
    return this.uploadsService.findByUser(
      request.user.userId,
    ).map((upload) => ({
      id: upload.id,
      originalName: upload.originalName,
      mimeType: upload.mimeType,
      size: upload.size,
      uploadedAt: upload.uploadedAt,
    }));
  }

  @Get(':id/download')
  async download(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Req() request: AuthenticatedRequest,
    @Res({ passthrough: true }) response: Response,
  ) {
    const upload = this.uploadsService.findOwnedFile(
      id,
      request.user.userId,
    );

    const file = await this.uploadsService.readOwnedFile(
      id,
      request.user.userId,
    );

    response.set({
      'Content-Type': upload.mimeType,
      'Content-Disposition': `attachment; filename="${upload.originalName}"`,
    });

    return new StreamableFile(file);
  }
}