import { describe, expect, it } from 'vitest';
import { REG_USER_NAME } from './reg';

describe('username validation', () => {
  it.each(['a', 'sam', '测试', 'user.name', 'a'.repeat(17), 'a'.repeat(20), '𠮷'.repeat(20)])(
    'accepts a username allowed by the API: %s',
    name => {
      expect(name).toMatch(REG_USER_NAME);
    }
  );

  it.each(['', 'a'.repeat(21), '𠮷'.repeat(21)])('rejects a username outside the API length range: %s', name => {
    expect(name).not.toMatch(REG_USER_NAME);
  });
});
