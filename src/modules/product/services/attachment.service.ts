import {
  BadRequestException,
  Injectable,
  Inject,
  NotFoundException,
} from '@nestjs/common';
import { IAttachmentService } from './iattachment.service';
import * as path from 'path';
import * as fs from 'fs';
import {
  HashMap,
  FileTreeNode,
  FileNode,
  FileNodeType,
  buildFileTree,
} from 'src/utils';
import { AttachmentEntity } from '../entities/attachment.entity';
import { IProductRepository } from '../repositories/iproduct.repository';
import { IAttachmentRepository } from '../repositories/iattachment.repository';

@Injectable()
export class AttachmentService implements IAttachmentService {
  private readonly maxNestedLevels: number = 10;
  private readonly uploadBasePath = path.resolve(
    process.cwd(),
    'public',
    'uploads',
  );

  constructor(
    @Inject('IAttachmentRepository')
    private attachmentRepository: IAttachmentRepository,
    @Inject('IProductRepository')
    private productRepository: IProductRepository,
  ) {
    this.ensureUploadDirectory();
  }
  private ensureUploadDirectory(): void {
    if (!fs.existsSync(this.uploadBasePath)) {
      fs.mkdirSync(this.uploadBasePath, { recursive: true });
    }
  }

  private getFileExtension(filename: string): string {
    const ext = path.extname(filename);
    return ext ? ext.substring(1).toLowerCase() : '';
  }

  private calculateNestedLevel(relativePath: string): number {
    if (!relativePath) return 0;
    return relativePath.split(/\/|\\/).filter((p) => p).length;
  }

  async uploadAttachment(
    productId: string,
    file: Express.Multer.File,
    dir: string = '',
  ): Promise<FileNode> {
    const physicalDir = path.join(this.uploadBasePath, productId, dir);
    const product = await this.productRepository.getOneById(productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const nestedLevel = this.calculateNestedLevel(dir);

    if (nestedLevel >= this.maxNestedLevels) {
      throw new BadRequestException(
        `Maximum nesting level of ${this.maxNestedLevels} exceeded`,
      );
    }

    // add random string after filename to avoid conflicts
    const randomString = Math.random().toString(36).substring(2, 10);
    const physicalPath = path.join(
      physicalDir,
      `${file.originalname.split(path.sep).pop()?.split('.').slice(0, -1).join('.')}_____${randomString}.${
        this.getFileExtension(file.originalname) || 'dat'
      }`,
    );

    await this.ensureFolderStructure(productId, dir);

    if (!fs.existsSync(physicalDir)) {
      fs.mkdirSync(physicalDir, { recursive: true });
    }

    // Save the file to the physical path
    fs.writeFileSync(physicalPath, file.buffer);

    await this.attachmentRepository.create({
      name: file.originalname,
      extension: this.getFileExtension(file.originalname),
      path: path.join(dir, file.originalname.split(path.sep).pop()),
      size: file.size,
      type: FileNodeType.FILE,
      productId: productId,
      nestedLevel,
    });

    return this.getAttachmentTree(productId);
  }

  private async ensureFolderStructure(
    productId: string,
    dir: string,
  ): Promise<void> {
    if (!dir) return;

    const pathParts = dir.split(/\/|\\/).filter((p) => p);

    let currentPath = '';

    for (let i = 0; i < pathParts.length; i++) {
      currentPath = path.join(currentPath, pathParts[i]);

      const existingFolder = await this.attachmentRepository.findByRelativePath(
        productId,
        currentPath,
      );

      if (!existingFolder) {
        await this.attachmentRepository.create({
          name: pathParts[i],
          extension: '',
          path: currentPath,
          size: 0,
          type: FileNodeType.FOLDER,
          nestedLevel: i,
          productId: productId,
        });
      }
    }
  }

  async getAttachmentTree(productId: string): Promise<FileNode> {
    const product = await this.productRepository.getOneById(productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const attachments =
      await this.attachmentRepository.findByProductId(productId);

    if (attachments.length === 0) {
      throw new NotFoundException('No attachments found');
    }

    return buildFileTree(attachments, productId);
  }

  async deleteAttachment(
    productId: string,
    relativePath: string,
  ): Promise<void> {
    const product = await this.productRepository.getOneById(productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const attachment = await this.attachmentRepository.findByRelativePath(
      productId,
      relativePath,
    );

    if (!attachment) {
      throw new NotFoundException('Attachment not found');
    }

    if (fs.existsSync(attachment.path)) {
      const stats = fs.statSync(attachment.path);
      if (stats.isDirectory()) {
        fs.rmSync(attachment.path, { recursive: true });
      } else {
        fs.unlinkSync(attachment.path);
      }
    }

    if (attachment.type === FileNodeType.FOLDER) {
      await this.attachmentRepository.deleteByProductIdAndPath(
        productId,
        relativePath,
      );
    } else {
      await this.attachmentRepository.delete(attachment.id);
    }
  }
}
