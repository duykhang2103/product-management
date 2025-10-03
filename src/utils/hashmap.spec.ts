import { HashMap } from './hashmap';
import { describe, it, expect, beforeEach } from '@jest/globals';

describe('HashMap', () => {
  let hashMap: HashMap<string>;

  beforeEach(() => {
    hashMap = new HashMap<string>();
  });

  describe('Basic Operations', () => {
    it('should set and get values correctly', () => {
      hashMap.set('key1', 'value1');
      hashMap.set('key2', 'value2');

      expect(hashMap.get('key1')).toBe('value1');
      expect(hashMap.get('key2')).toBe('value2');
    });

    it('should return undefined for non-existent keys', () => {
      expect(hashMap.get('nonexistent')).toBeUndefined();
    });

    it('should update existing values', () => {
      hashMap.set('key1', 'value1');
      hashMap.set('key1', 'updated_value');

      expect(hashMap.get('key1')).toBe('updated_value');
    });

    it('should handle has() method correctly', () => {
      hashMap.set('key1', 'value1');

      expect(hashMap.has('key1')).toBe(true);
      expect(hashMap.has('nonexistent')).toBe(false);
    });
  });

  describe('Delete Operations', () => {
    it('should delete existing keys', () => {
      hashMap.set('key1', 'value1');
      hashMap.set('key2', 'value2');

      const deleted = hashMap.delete('key1');

      expect(deleted).toBe(true);
      expect(hashMap.has('key1')).toBe(false);
      expect(hashMap.get('key1')).toBeUndefined();
      expect(hashMap.has('key2')).toBe(true);
    });

    it('should return false when deleting non-existent keys', () => {
      const deleted = hashMap.delete('nonexistent');

      expect(deleted).toBe(false);
    });

    it('should handle deleting from collision chains', () => {
      // Force collision by using keys that hash to same bucket
      const key1 = 'a'; // These may collide depending on hash function
      const key2 = 'aa';

      hashMap.set(key1, 'value1');
      hashMap.set(key2, 'value2');

      hashMap.delete(key1);

      expect(hashMap.has(key1)).toBe(false);
      expect(hashMap.has(key2)).toBe(true);
      expect(hashMap.get(key2)).toBe('value2');
    });
  });

  describe('Size and Clear', () => {
    it('should track size correctly', () => {
      expect(hashMap.getSize()).toBe(0);

      hashMap.set('key1', 'value1');
      expect(hashMap.getSize()).toBe(1);

      hashMap.set('key2', 'value2');
      expect(hashMap.getSize()).toBe(2);

      hashMap.set('key1', 'updated'); // Update existing
      expect(hashMap.getSize()).toBe(2);

      hashMap.delete('key1');
      expect(hashMap.getSize()).toBe(1);
    });

    it('should clear all entries', () => {
      hashMap.set('key1', 'value1');
      hashMap.set('key2', 'value2');
      hashMap.set('key3', 'value3');

      hashMap.clear();

      expect(hashMap.getSize()).toBe(0);
      expect(hashMap.has('key1')).toBe(false);
      expect(hashMap.has('key2')).toBe(false);
      expect(hashMap.has('key3')).toBe(false);
    });
  });

  describe('Edge Cases and Collision Handling', () => {
    it('should handle null and undefined values', () => {
      hashMap.set('nullKey', null);
      hashMap.set('undefinedKey', undefined);

      expect(hashMap.get('nullKey')).toBeNull();
      expect(hashMap.get('undefinedKey')).toBeUndefined();
      expect(hashMap.has('nullKey')).toBe(true);
      expect(hashMap.has('undefinedKey')).toBe(false);
    });

    it('should handle empty string keys', () => {
      hashMap.set('', 'empty_string_value');

      expect(hashMap.get('')).toBe('empty_string_value');
      expect(hashMap.has('')).toBe(true);
    });

    it('should handle many entries (collision testing)', () => {
      const entries = new Map<string, string>();

      // Add many entries to force collisions
      for (let i = 0; i < 100; i++) {
        const key = `key_${i}`;
        const value = `value_${i}`;
        entries.set(key, value);
        hashMap.set(key, value);
      }

      // Verify all entries
      entries.forEach((expectedValue, key) => {
        expect(hashMap.get(key)).toBe(expectedValue);
        expect(hashMap.has(key)).toBe(true);
      });

      expect(hashMap.getSize()).toBe(100);
    });

    it('should handle keys with special characters', () => {
      const specialKeys = [
        'key with spaces',
        'key/with/slashes',
        'key.with.dots',
        'key-with-dashes',
        'key_with_underscores',
        'key@with#symbols$',
      ];

      specialKeys.forEach((key, index) => {
        hashMap.set(key, `value${index}`);
      });

      specialKeys.forEach((key, index) => {
        expect(hashMap.get(key)).toBe(`value${index}`);
        expect(hashMap.has(key)).toBe(true);
      });
    });
  });

  describe('Performance and Stress Testing', () => {
    it('should handle rapid insertions and deletions', () => {
      const operations = 1000;

      // Insert many items
      for (let i = 0; i < operations; i++) {
        hashMap.set(`key_${i}`, `value_${i}`);
      }

      expect(hashMap.getSize()).toBe(operations);

      // Delete every other item
      for (let i = 0; i < operations; i += 2) {
        hashMap.delete(`key_${i}`);
      }

      expect(hashMap.getSize()).toBe(operations / 2);

      // Verify remaining items
      for (let i = 1; i < operations; i += 2) {
        expect(hashMap.has(`key_${i}`)).toBe(true);
        expect(hashMap.get(`key_${i}`)).toBe(`value_${i}`);
      }
    });
  });

  describe('Type Safety', () => {
    it('should work with different value types', () => {
      const numberMap = new HashMap<number>();
      const objectMap = new HashMap<{ id: number; name: string }>();

      numberMap.set('num1', 42);
      numberMap.set('num2', 3.14);

      expect(numberMap.get('num1')).toBe(42);
      expect(numberMap.get('num2')).toBe(3.14);

      const obj1 = { id: 1, name: 'test1' };
      const obj2 = { id: 2, name: 'test2' };

      objectMap.set('obj1', obj1);
      objectMap.set('obj2', obj2);

      expect(objectMap.get('obj1')).toEqual(obj1);
      expect(objectMap.get('obj2')).toEqual(obj2);
    });
  });
});
