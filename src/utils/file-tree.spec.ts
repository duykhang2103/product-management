import { buildFileTree, FileNodeType } from './file-tree';
import { describe, it, expect } from '@jest/globals';

describe('File Tree Builder', () => {
  describe('Basic Tree Building', () => {
    it('should build a simple file tree', () => {
      const attachments = [
        {
          id: 'file1',
          name: 'document.pdf',
          path: 'document.pdf',
          extension: 'pdf',
          size: 1024,
          type: FileNodeType.FILE,
          nestedLevel: 0,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
        {
          id: 'file2',
          name: 'image.jpg',
          path: 'image.jpg',
          extension: 'jpg',
          size: 2048,
          type: FileNodeType.FILE,
          nestedLevel: 0,
          productId: 'product1',
          createdAt: new Date('2024-01-02'),
        },
      ];

      const tree = buildFileTree(attachments);

      expect(tree).toBeDefined();
      expect(tree.name).toBe('product1');
      expect(tree.type).toBe(FileNodeType.FOLDER);
      expect(tree.children).toHaveLength(2);

      const fileNames = tree.children?.map((child) => child.name).sort();
      expect(fileNames).toEqual(['document.pdf', 'image.jpg']);
    });

    it('should handle nested folder structure', () => {
      const attachments = [
        {
          id: 'folder1',
          name: 'images',
          path: 'images',
          type: FileNodeType.FOLDER,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
        {
          id: 'file1',
          name: 'photo.jpg',
          path: 'images/photo.jpg',
          extension: 'jpg',
          size: 1024,
          type: FileNodeType.FILE,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-02'),
        },
      ];

      const tree = buildFileTree(attachments);

      expect(tree.children).toHaveLength(1);

      const imagesFolder = tree.children?.[0];
      expect(imagesFolder?.name).toBe('images');
      expect(imagesFolder?.type).toBe(FileNodeType.FOLDER);
      expect(imagesFolder?.children).toHaveLength(1);

      const photoFile = imagesFolder?.children?.[0];
      expect(photoFile?.name).toBe('photo.jpg');
      expect(photoFile?.type).toBe(FileNodeType.FILE);
      expect(photoFile?.extension).toBe('jpg');
      expect(photoFile?.size).toBe(1024);
    });

    it('should handle deep nesting (multiple levels)', () => {
      const attachments = [
        {
          id: 'folder1',
          name: 'docs',
          path: 'docs',
          type: FileNodeType.FOLDER,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
        {
          id: 'folder2',
          name: 'legal',
          path: 'docs/legal',
          type: FileNodeType.FOLDER,
          nestedLevel: 2,
          productId: 'product1',
          createdAt: new Date('2024-01-02'),
        },
        {
          id: 'file1',
          name: 'contract.pdf',
          path: 'docs/legal/contract.pdf',
          extension: 'pdf',
          size: 5120,
          type: FileNodeType.FILE,
          nestedLevel: 2,
          productId: 'product1',
          createdAt: new Date('2024-01-03'),
        },
      ];

      const tree = buildFileTree(attachments);

      const docsFolder = tree.children?.[0];
      expect(docsFolder?.name).toBe('docs');

      const legalFolder = docsFolder?.children?.[0];
      expect(legalFolder?.name).toBe('legal');

      const contractFile = legalFolder?.children?.[0];
      expect(contractFile?.name).toBe('contract.pdf');
      expect(contractFile?.path).toBe('docs/legal/contract.pdf');
    });
  });

  describe('Complex Tree Structures', () => {
    it('should handle mixed files and folders at same level', () => {
      const attachments = [
        {
          id: 'file1',
          name: 'readme.txt',
          path: 'readme.txt',
          extension: 'txt',
          size: 512,
          type: FileNodeType.FILE,
          nestedLevel: 0,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
        {
          id: 'folder1',
          name: 'assets',
          path: 'assets',
          type: FileNodeType.FOLDER,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-02'),
        },
        {
          id: 'file2',
          name: 'icon.png',
          path: 'assets/icon.png',
          extension: 'png',
          size: 1024,
          type: FileNodeType.FILE,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-03'),
        },
        {
          id: 'file3',
          name: 'changelog.md',
          path: 'changelog.md',
          extension: 'md',
          size: 256,
          type: FileNodeType.FILE,
          nestedLevel: 0,
          productId: 'product1',
          createdAt: new Date('2024-01-04'),
        },
      ];

      const tree = buildFileTree(attachments);

      expect(tree.children).toHaveLength(3); // 2 files + 1 folder

      const rootItems = tree.children?.map((child) => ({
        name: child.name,
        type: child.type,
      }));
      expect(rootItems).toContainEqual({
        name: 'readme.txt',
        type: FileNodeType.FILE,
      });
      expect(rootItems).toContainEqual({
        name: 'changelog.md',
        type: FileNodeType.FILE,
      });
      expect(rootItems).toContainEqual({
        name: 'assets',
        type: FileNodeType.FOLDER,
      });

      const assetsFolder = tree.children?.find(
        (child) => child.name === 'assets',
      );
      expect(assetsFolder?.children).toHaveLength(1);
      expect(assetsFolder?.children?.[0].name).toBe('icon.png');
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty attachments array', () => {
      const tree = buildFileTree([]);

      expect(tree).toBeDefined();
      expect(tree.name).toBe('root');
      expect(tree.type).toBe(FileNodeType.FOLDER);
      expect(tree.children).toEqual(undefined);
    });

    it('should handle single file attachment', () => {
      const attachments = [
        {
          id: 'file1',
          name: 'single.txt',
          path: 'single.txt',
          extension: 'txt',
          size: 100,
          type: FileNodeType.FILE,
          nestedLevel: 0,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
      ];

      const tree = buildFileTree(attachments);

      expect(tree.children).toHaveLength(1);
      expect(tree.children?.[0].name).toBe('single.txt');
      expect(tree.children?.[0].type).toBe(FileNodeType.FILE);
    });

    it('should handle folders without files', () => {
      const attachments = [
        {
          id: 'folder1',
          name: 'empty-folder',
          path: 'empty-folder',
          type: FileNodeType.FOLDER,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
      ];

      const tree = buildFileTree(attachments);

      const emptyFolder = tree.children?.[0];
      expect(emptyFolder?.name).toBe('empty-folder');
      expect(emptyFolder?.type).toBe(FileNodeType.FOLDER);
      expect(emptyFolder?.children).toEqual(undefined);
    });

    it('should handle files with no extension', () => {
      const attachments = [
        {
          id: 'file1',
          name: 'README',
          path: 'README',
          type: FileNodeType.FILE,
          size: 1024,
          nestedLevel: 0,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
      ];

      const tree = buildFileTree(attachments);

      const file = tree.children?.[0];
      expect(file?.name).toBe('README');
      expect(file?.extension).toBeUndefined();
    });
  });

  describe('Tree Structure Validation', () => {
    it('should properly set parent-child relationships', () => {
      const attachments = [
        {
          id: 'folder1',
          name: 'parent',
          path: 'parent',
          type: FileNodeType.FOLDER,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
        {
          id: 'file1',
          name: 'child.txt',
          path: 'parent/child.txt',
          extension: 'txt',
          size: 512,
          type: FileNodeType.FILE,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-02'),
        },
      ];

      const tree = buildFileTree(attachments);

      const parentFolder = tree.children?.[0];
      expect(parentFolder?.children).toHaveLength(1);

      const childFile = parentFolder?.children?.[0];
      expect(childFile?.name).toBe('child.txt');
      expect(childFile?.path).toBe('parent/child.txt');
    });

    it('should handle maximum nesting levels', () => {
      const attachments = [
        {
          id: 'folder1',
          name: 'level1',
          path: 'level1',
          type: FileNodeType.FOLDER,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
        {
          id: 'folder2',
          name: 'level2',
          path: 'level1/level2',
          type: FileNodeType.FOLDER,
          nestedLevel: 2,
          productId: 'product1',
          createdAt: new Date('2024-01-02'),
        },
        {
          id: 'file1',
          name: 'deep.txt',
          path: 'level1/level2/deep.txt',
          extension: 'txt',
          size: 100,
          type: FileNodeType.FILE,
          nestedLevel: 2,
          productId: 'product1',
          createdAt: new Date('2024-01-03'),
        },
      ];

      const tree = buildFileTree(attachments);

      let currentNode = tree;
      expect(currentNode.name).toBe('product1');

      currentNode = currentNode.children?.[0]!;
      expect(currentNode.name).toBe('level1');

      currentNode = currentNode.children?.[0]!;
      expect(currentNode.name).toBe('level2');

      const deepFile = currentNode.children?.[0];
      expect(deepFile?.name).toBe('deep.txt');
      expect(deepFile?.type).toBe(FileNodeType.FILE);
    });
  });

  describe('Data Integrity', () => {
    it('should preserve all file metadata', () => {
      const createdDate = new Date('2024-01-15T10:30:00Z');
      const attachments = [
        {
          id: 'file1',
          name: 'test-file.pdf',
          path: 'documents/test-file.pdf',
          extension: 'pdf',
          size: 2048576,
          type: FileNodeType.FILE,
          nestedLevel: 1,
          productId: 'product1',
          createdAt: createdDate,
        },
      ];

      const tree = buildFileTree(attachments);

      const testFile = tree.children[0];

      expect(testFile).toMatchObject({
        id: 'file1',
        name: 'test-file.pdf',
        path: 'documents/test-file.pdf',
        extension: 'pdf',
        size: 2048576,
        type: FileNodeType.FILE,
        createdAt: createdDate,
      });
    });

    it('should handle special characters in file names', () => {
      const attachments = [
        {
          id: 'file1',
          name: 'file with spaces & symbols!.txt',
          path: 'file with spaces & symbols!.txt',
          extension: 'txt',
          size: 100,
          type: FileNodeType.FILE,
          nestedLevel: 0,
          productId: 'product1',
          createdAt: new Date('2024-01-01'),
        },
      ];

      const tree = buildFileTree(attachments);

      expect(tree.children?.[0].name).toBe('file with spaces & symbols!.txt');
    });
  });
});
