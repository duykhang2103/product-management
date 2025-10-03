import { Inject, Injectable } from '@nestjs/common';
import { IProductService } from './iproduct.service';
import {
  CreateProductDto,
  FilterProductDto,
  UpdateProductDto,
} from '../dto/crud-product.dto';
import { IProductRepository } from '../repositories/iproduct.repository';
import { IAttachmentRepository } from '../repositories/iattachment.repository';
@Injectable()
export class ProductService implements IProductService {
  constructor(
    @Inject('IProductRepository')
    private productRepository: IProductRepository,
    @Inject('IAttachmentRepository')
    private attachmentRepository: IAttachmentRepository,
  ) {}

  getById(id: string) {
    return this.productRepository.getOneById(id);
  }

  filter(query?: FilterProductDto) {
    return this.productRepository.getByOptions(query);
  }

  create(data: CreateProductDto) {
    return this.productRepository.create(data);
  }

  update(id: string, data: UpdateProductDto) {
    return this.productRepository.update(id, data);
  }

  delete(id: string) {
    this.attachmentRepository.deleteByProductIdAndPath(id, '');
    return this.productRepository.deleteMany([id]);
  }
}
