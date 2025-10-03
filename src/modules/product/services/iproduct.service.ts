import {
  CreateProductDto,
  FilterProductDto,
  UpdateProductDto,
} from '../dto/crud-product.dto';
import { ProductEntity } from '../entities/product.entity';
import { DeleteResult } from 'typeorm';

export interface IProductService {
  getById(id: string): Promise<ProductEntity>;
  filter(query?: FilterProductDto): Promise<ProductEntity[]>;
  create(data: CreateProductDto): Promise<ProductEntity>;
  update(id: string, data: UpdateProductDto): Promise<ProductEntity>;
  delete(id: string): Promise<DeleteResult>;
}
