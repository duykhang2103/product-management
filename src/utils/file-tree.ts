import { IAttachmentData } from './common';
import { HashMap } from './hashmap';

export enum FileNodeType {
  FILE = 'FILE',
  FOLDER = 'FOLDER',
}

export interface FileNode {
  id: string;
  name: string;
  type: FileNodeType;
  path: string;
  extension?: string;
  size?: number;
  createdAt: Date;
  children?: FileNode[];
}

export class FileTreeNode {
  id: string;
  name: string;
  type: FileNodeType;
  path: string;
  extension?: string;
  size?: number;
  createdAt: Date;
  children: HashMap<FileTreeNode>;
  parent: FileTreeNode | null;

  constructor(
    id: string,
    name: string,
    type: FileNodeType,
    path: string,
    createdAt: Date = new Date(),
    parent: FileTreeNode | null = null,
  ) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.path = path;
    this.createdAt = createdAt;
    this.parent = parent;
    this.children = new HashMap<FileTreeNode>();
  }

  addChild(child: FileTreeNode): void {
    this.children.set(child.name, child);
  }

  getChild(name: string): FileTreeNode | undefined {
    return this.children.get(name);
  }

  toJSON(): FileNode {
    const node: FileNode = {
      id: this.id,
      name: this.name,
      type: this.type,
      path: this.path,
      createdAt: this.createdAt,
    };

    if (this.extension) {
      node.extension = this.extension;
    }

    if (this.size !== undefined) {
      node.size = this.size;
    }

    // Check if this is a folder
    const isFolder = this.type === FileNodeType.FOLDER;

    if (isFolder && this.children.getSize() > 0) {
      node.children = this.children.values().map((child) => child.toJSON());
    }

    return node;
  }
}

export function buildFileTree(
  attachments: IAttachmentData[],
  productId?: string,
): FileNode {
  const nodeMap = new HashMap<FileTreeNode>();

  // Root node represents the product or a generic root
  const rootId = productId || attachments[0]?.productId || 'root';
  const root = new FileTreeNode(
    rootId,
    rootId,
    FileNodeType.FOLDER,
    '', // Root has empty path
    new Date(),
  );
  nodeMap.set('', root);

  if (attachments.length === 0) {
    return root.toJSON();
  }

  const sortedAttachments = attachments.sort(
    (a, b) => a.nestedLevel - b.nestedLevel,
  );

  for (const attachment of sortedAttachments) {
    // Normalize path separators to forward slashes consistently
    const normalizedPath = attachment.path.replace(/\\/g, '/');
    const pathParts = normalizedPath.split('/').filter((p) => p);

    // Find parent path - should match how we stored it in nodeMap
    const parentPath =
      pathParts.length > 1 ? pathParts.slice(0, -1).join('/') : '';

    const parentNode = nodeMap.get(parentPath) || root;

    const node = new FileTreeNode(
      attachment.id,
      attachment.name,
      attachment.type as FileNodeType,
      normalizedPath, // Use normalized path
      attachment.createdAt,
      parentNode,
    );

    if (attachment.type === FileNodeType.FILE) {
      node.extension = attachment.extension;
      node.size = attachment.size;
    }

    parentNode.addChild(node);
    nodeMap.set(normalizedPath, node);
  }

  return root.toJSON();
}
