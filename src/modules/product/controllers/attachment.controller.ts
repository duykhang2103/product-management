import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  UploadedFile,
  UseInterceptors,
  ParseUUIDPipe,
  Inject,
  Body,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { IAttachmentService } from '../services/iattachment.service';
import { errorResponse, FileNode, successResponse } from 'src/utils';
import { ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UploadAttachmentDto } from '../dto/crud-attachment.dto';

@Controller('product/:productId/attachment')
@ApiTags('Attachment')
export class AttachmentController {
  constructor(
    @Inject('IAttachmentService')
    private readonly attachmentService: IAttachmentService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Upload attachment for a product' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  async uploadAttachment(
    @Param('productId', ParseUUIDPipe) productId: string,
    @Body() uploadBody: UploadAttachmentDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    try {
      const data = await this.attachmentService.uploadAttachment(
        productId,
        file,
        uploadBody.path,
      );
      return successResponse(data, 'Attachment uploaded successfully');
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get attachment tree for a product' })
  async getAttachments(@Param('productId', ParseUUIDPipe) productId: string) {
    try {
      const data = await this.attachmentService.getAttachmentTree(productId);
      return successResponse(data);
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }

  @Delete()
  @ApiOperation({ summary: 'Delete attachment for a product' })
  async deleteAttachment(
    @Param('productId', ParseUUIDPipe) productId: string,
    @Param('path') relativePath: string,
  ) {
    try {
      await this.attachmentService.deleteAttachment(productId, relativePath);
      return successResponse(null, 'Attachment deleted successfully');
    } catch (error) {
      console.log('Error: ', error);
      return errorResponse(error.message);
    }
  }
}
