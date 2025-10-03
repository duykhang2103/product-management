import { AttachmentEntity } from '../../product/entities/attachment.entity';
import { DeleteResult } from 'typeorm';
import { CreateAttachmentDto } from '../../product/dto/crud-attachment.dto';

export interface IAttachmentRepository {
  create(data: CreateAttachmentDto): Promise<AttachmentEntity>;
  getById(id: string): Promise<AttachmentEntity>;
  delete(id: string): Promise<DeleteResult>;
  findByProductId(productId: string): Promise<AttachmentEntity[]>;
  findByRelativePath(
    productId: string,
    path: string,
  ): Promise<AttachmentEntity | null>;
  deleteByProductIdAndPath(productId: string, path: string): Promise<void>;
}
