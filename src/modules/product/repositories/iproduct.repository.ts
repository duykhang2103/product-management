import { ProductEntity } from '../entities/product.entity';
import { DeleteResult } from 'typeorm';
import {
  CreateProductDto,
  FilterProductDto,
  UpdateProductDto,
} from '../dto/crud-product.dto';

export interface IProductRepository {
  getOneById(id: string): Promise<ProductEntity>;
  getByOptions(query?: FilterProductDto): Promise<ProductEntity[]>;
  create(data: CreateProductDto): Promise<ProductEntity>;
  update(id: string, data: UpdateProductDto): Promise<ProductEntity>;
  deleteMany(ids: string[]): Promise<DeleteResult>;
  deleteAll(): Promise<void>;
}
