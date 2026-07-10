export type CodeSegment = { type: 'text'; value: string } | { type: 'blank'; id: string };

const BLANK_PATTERN = /\{\{(blank_\d+)\}\}/g;

// Splits a code string on `{{blank_n}}` markers into alternating text/blank
// segments. Intentionally simple — no AST parsing, per the build spec.
export function tokenizeCode(code: string): CodeSegment[] {
  const segments: CodeSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  BLANK_PATTERN.lastIndex = 0;
  while ((match = BLANK_PATTERN.exec(code)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: code.slice(lastIndex, match.index) });
    }
    segments.push({ type: 'blank', id: match[1] });
    lastIndex = BLANK_PATTERN.lastIndex;
  }
  if (lastIndex < code.length) {
    segments.push({ type: 'text', value: code.slice(lastIndex) });
  }
  return segments;
}
