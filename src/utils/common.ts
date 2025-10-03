import { FileNodeType } from './file-tree';

export interface IAttachmentData {
  id: string;
  name: string;
  path: string;
  extension?: string;
  size?: number;
  type: FileNodeType;
  nestedLevel: number;
  productId: string;
  createdAt: Date;
}
