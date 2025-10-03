import { FileNodeType } from 'src/utils';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ATTACHMENT')
export class AttachmentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string; // file or folder name

  @Column({ type: 'varchar', length: 1024 })
  path: string; // relative path under uploads root, e.g. "1234/images/photo.jpg"

  @Column({ type: 'varchar', length: 32, nullable: true })
  extension?: string; // ".jpg" or null for folders

  @Column({ type: 'bigint', nullable: true })
  size?: number; // bytes (null for folders)

  @Column({ type: 'enum', enum: FileNodeType, default: FileNodeType.FILE })
  type: FileNodeType; // type of attachment (file or folder)

  @Column({ type: 'int', default: 0 })
  nestedLevel: number; // depth in the tree

  @Column({ type: 'uuid' })
  productId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
