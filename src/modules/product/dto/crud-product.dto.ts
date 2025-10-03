import { ApiProperty, PartialType } from '@nestjs/swagger';

export class FilterProductDto {
  @ApiProperty({ example: 'Product Name', required: false })
  name?: string;

  @ApiProperty({ example: 100, required: false })
  price?: number;

  @ApiProperty({ example: 10, required: false })
  stock?: number;
}

export class CreateProductDto {
  @ApiProperty({ example: 'Product Name' })
  name: string;

  @ApiProperty({ example: 'Product Description', required: false })
  description?: string;

  @ApiProperty({ example: 100 })
  price: number;

  @ApiProperty({ example: 10, required: false })
  stock?: number;
}

export class UpdateProductDto extends PartialType(CreateProductDto) {}
