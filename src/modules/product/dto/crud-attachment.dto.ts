import { ApiProperty, PartialType } from '@nestjs/swagger';
import { FileNodeType } from 'src/utils';
export class CreateAttachmentDto {
  @ApiProperty({ example: 'Attachment Name' })
  name: string;
  @ApiProperty({ example: 'Description', required: false })
  description?: string;
  @ApiProperty({ example: 'path/to/file.jpg' })
  path: string;
  @ApiProperty({ example: 'jpg' })
  extension: string;
  @ApiProperty({ example: 1024 })
  size: number;
  type: FileNodeType; // 'file' or 'folder'
  @ApiProperty({ example: 0 })
  nestedLevel: number; // depth in the tree
  @ApiProperty({ example: 'product-uuid' })
  productId: string;
}

export class UploadAttachmentDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'File upload',
    required: false,
  })
  file: Express.Multer.File;

  @ApiProperty({
    type: 'string',
    description: 'Full path for the attachment',
    required: false,
    default: '',
  })
  path?: string;
}

export class UpdateAttachmentDto extends PartialType(CreateAttachmentDto) {}
