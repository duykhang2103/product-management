import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';

/**
 * Configuration for the swagger documentation
 */
const SWAGGER_CONFIG = {
  title: 'Product Service API',
  description:
    'Product Service API for managing products and their attachments',
  version: '1.0',
};

export function createDocument(app: INestApplication): OpenAPIObject {
  const builder = new DocumentBuilder()
    .setTitle(SWAGGER_CONFIG.title)
    .setDescription(SWAGGER_CONFIG.description)
    .setVersion(SWAGGER_CONFIG.version);
  const options = builder.build();

  return SwaggerModule.createDocument(app, options);
}
