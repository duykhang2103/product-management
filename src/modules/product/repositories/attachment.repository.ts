import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository } from 'typeorm';
import { IAttachmentRepository } from './iattachment.repository';
import { AttachmentEntity } from '../../product/entities/attachment.entity';
import { CreateAttachmentDto } from '../../product/dto/crud-attachment.dto';

@Injectable()
export class AttachmentRepository implements IAttachmentRepository {
  constructor(
    @InjectRepository(AttachmentEntity)
    private readonly attachmentRepository: Repository<AttachmentEntity>,
  ) {}

  create(data: CreateAttachmentDto): Promise<AttachmentEntity> {
    return this.attachmentRepository.save(data);
  }

  getById(id: string): Promise<AttachmentEntity> {
    return this.attachmentRepository.findOneBy({ id });
  }

  async update(
    id: string,
    data: Partial<AttachmentEntity>,
  ): Promise<AttachmentEntity> {
    await this.attachmentRepository.update(id, data);
    return this.getById(id);
  }

  async delete(id: string): Promise<DeleteResult> {
    return await this.attachmentRepository.delete(id);
  }

  async findByProductId(productId: string): Promise<AttachmentEntity[]> {
    return await this.attachmentRepository.find({
      where: { productId },
      order: { path: 'ASC' },
    });
  }

  async findByRelativePath(
    productId: string,
    path: string,
  ): Promise<AttachmentEntity | null> {
    return await this.attachmentRepository.findOne({
      where: { productId, path },
    });
  }

  async deleteByProductIdAndPath(
    productId: string,
    path: string,
  ): Promise<void> {
    await this.attachmentRepository
      .createQueryBuilder()
      .delete()
      .where('productId = :productId', { productId })
      .andWhere('path LIKE :path', { path: `${path}%` })
      .execute();
  }
}
