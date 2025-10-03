import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Inject,
  Query,
} from '@nestjs/common';
import {
  CreateProductDto,
  FilterProductDto,
  UpdateProductDto,
} from '../dto/crud-product.dto';
import { IProductService } from '../services/iproduct.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { errorResponse, successResponse } from 'src/utils';

@Controller('product')
@ApiTags('Product')
export class ProductController {
  constructor(
    @Inject('IProductService')
    private readonly productService: IProductService,
  ) {}

  @Post()
  public async create(@Body() createProductDto: CreateProductDto) {
    try {
      const data = await this.productService.create(createProductDto);
      return successResponse(data, 'Product created successfully');
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  public async getAll(@Query() body: FilterProductDto) {
    try {
      const data = await this.productService.filter(body);
      return successResponse(data);
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  public async findOne(@Param('id') id: string) {
    try {
      const data = await this.productService.getById(id);
      return successResponse(data);
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update product by ID' })
  public async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    try {
      const data = await this.productService.update(id, updateProductDto);
      return successResponse(data, 'Product updated successfully');
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete product by ID' })
  public async remove(@Param('id') id: string) {
    try {
      await this.productService.delete(id);
      return successResponse(null, 'Product deleted successfully');
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }
}
