import { colors, radius, spacing, typography } from './theme';

describe('theme tokens', () => {
  it('exposes the exact accent color specified in the design spec', () => {
    expect(colors.accent).toBe('#E8A87C');
  });

  it('exposes the full spacing scale', () => {
    expect(spacing).toEqual({ xs: 4, sm: 8, md: 16, lg: 24, xl: 32 });
  });

  it('exposes the full radius scale', () => {
    expect(radius).toEqual({ sm: 6, md: 8, lg: 12, pill: 999 });
  });

  it('exposes the mono font for code blocks', () => {
    expect(typography.mono).toBe('JetBrainsMono_400Regular');
  });
});
