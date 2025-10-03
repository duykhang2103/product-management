import { FileNode } from 'src/utils';

export interface IAttachmentService {
  uploadAttachment(
    productId: string,
    file: Express.Multer.File,
    fullPath: string,
  ): Promise<FileNode>;
  getAttachmentTree(productId: string): Promise<FileNode>;
  deleteAttachment(productId: string, relativePath: string): Promise<void>;
}
