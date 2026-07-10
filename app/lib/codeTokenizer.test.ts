import { tokenizeCode } from './codeTokenizer';

describe('tokenizeCode', () => {
  it('returns a single text segment when there are no blanks', () => {
    expect(tokenizeCode('return nums')).toEqual([{ type: 'text', value: 'return nums' }]);
  });

  it('splits text and blanks in order', () => {
    const code = 'left, right = 0, len(nums) - 1\nwhile left < right:\n    {{blank_1}}';
    expect(tokenizeCode(code)).toEqual([
      { type: 'text', value: 'left, right = 0, len(nums) - 1\nwhile left < right:\n    ' },
      { type: 'blank', id: 'blank_1' },
    ]);
  });

  it('handles multiple blanks with text in between', () => {
    const code = 'a = {{blank_1}} + {{blank_2}}';
    expect(tokenizeCode(code)).toEqual([
      { type: 'text', value: 'a = ' },
      { type: 'blank', id: 'blank_1' },
      { type: 'text', value: ' + ' },
      { type: 'blank', id: 'blank_2' },
    ]);
  });

  it('handles a blank at the very start and end with no surrounding text', () => {
    expect(tokenizeCode('{{blank_1}}')).toEqual([{ type: 'blank', id: 'blank_1' }]);
  });
});
