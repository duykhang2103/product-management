import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity';
import { ProductService } from './services/product.service';
import { ProductController } from './controllers/product.controller';
import { ProductRepository } from './repositories/product.repository';
import { AttachmentController } from './controllers/attachment.controller';
import { AttachmentEntity } from './entities/attachment.entity';
import { AttachmentRepository } from './repositories/attachment.repository';
import { AttachmentService } from './services/attachment.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProductEntity, AttachmentEntity])],
  controllers: [ProductController, AttachmentController],
  providers: [
    {
      provide: 'IProductService',
      useClass: ProductService,
    },
    {
      provide: 'IProductRepository',
      useClass: ProductRepository,
    },
    {
      provide: 'IAttachmentService',
      useClass: AttachmentService,
    },
    {
      provide: 'IAttachmentRepository',
      useClass: AttachmentRepository,
    },
  ],
})
export class ProductModule {}
