import {
  BadRequestException,
  Controller,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { existsSync, mkdirSync } from 'fs';
import { extname, join } from 'path';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

const { diskStorage } = require('multer') as {
  diskStorage: (options: {
    destination: (
      req: unknown,
      file: { originalname: string; mimetype: string },
      callback: (error: Error | null, destination: string) => void,
    ) => void;
    filename: (
      req: unknown,
      file: { originalname: string; mimetype: string },
      callback: (error: Error | null, filename: string) => void,
    ) => void;
  }) => unknown;
};

const uploadsDirectory = join(process.cwd(), 'uploads');

function ensureUploadsDirectory() {
  if (!existsSync(uploadsDirectory)) {
    mkdirSync(uploadsDirectory, { recursive: true });
  }
}

function resolveImageExtension(originalName: string, mimeType: string) {
  const originalExtension = extname(originalName);

  if (originalExtension) {
    return originalExtension.toLowerCase();
  }

  if (mimeType === 'image/png') {
    return '.png';
  }

  if (mimeType === 'image/webp') {
    return '.webp';
  }

  if (mimeType === 'image/gif') {
    return '.gif';
  }

  return '.jpg';
}

@UseGuards(JwtAuthGuard)
@Controller('admin/uploads')
export class UploadsController {
  @Post('image')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, callback) => {
          ensureUploadsDirectory();
          callback(null, uploadsDirectory);
        },
        filename: (_req, file, callback) => {
          const extension = resolveImageExtension(file.originalname, file.mimetype);
          callback(null, `${Date.now()}-${randomUUID()}${extension}`);
        },
      }),
      fileFilter: (_req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          callback(new BadRequestException('Only image uploads are allowed'), false);
          return;
        }

        callback(null, true);
      },
      limits: {
        fileSize: 20 * 1024 * 1024,
      },
    }),
  )
  uploadImage(
    @UploadedFile() file: { filename: string } | undefined,
    @Req() request: { protocol: string; get(name: string): string | undefined },
  ) {
    if (!file) {
      throw new BadRequestException('Image file is required');
    }

    const host = request.get('host');

    if (!host) {
      throw new BadRequestException('Unable to resolve upload host');
    }

    return {
      imageUrl: `${request.protocol}://${host}/uploads/${file.filename}`,
    };
  }
}
