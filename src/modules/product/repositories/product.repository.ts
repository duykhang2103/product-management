import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository } from 'typeorm';
import { IProductRepository } from './iproduct.repository';
import { ProductEntity } from '../entities/product.entity';
import {
  CreateProductDto,
  FilterProductDto,
  UpdateProductDto,
} from '../dto/crud-product.dto';

@Injectable()
export class ProductRepository implements IProductRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  getOneById(id: string): Promise<ProductEntity> {
    return this.productRepository.findOneBy({ id });
  }

  getByOptions(query?: FilterProductDto): Promise<ProductEntity[]> {
    const { name, price, stock } = query || {};
    const qb = this.productRepository.createQueryBuilder('product');

    if (name) {
      qb.andWhere('product.name LIKE :name', { name: `%${name}%` });
    }
    if (price) {
      qb.andWhere('product.price = :price', { price });
    }
    if (stock) {
      qb.andWhere('product.stock >= :stock', { stock });
    }

    return qb.getMany();
  }

  create(data: CreateProductDto): Promise<ProductEntity> {
    return this.productRepository.save(data);
  }

  async update(id: string, data: UpdateProductDto): Promise<ProductEntity> {
    await this.productRepository.update(id, data);
    return this.productRepository.findOneBy({ id });
  }

  deleteMany(ids: string[]): Promise<DeleteResult> {
    return this.productRepository.delete(ids);
  }

  async deleteAll(): Promise<void> {
    await this.productRepository.clear();
  }
}
