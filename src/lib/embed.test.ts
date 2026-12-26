import { describe, expect, it } from 'vitest';

import { buttonSnippet, websiteLeadUrl } from './embed';

const base = {
  leadUrl: 'https://crewcraftapp.com/r/abc-123',
  label: 'Request service',
  accent: '#E8722A',
  accentFg: '#FFFFFF',
  credit: true,
};

describe('buttonSnippet', () => {
  it('links to the lead page, tagged as coming from their website', () => {
    expect(websiteLeadUrl(base.leadUrl)).toBe('https://crewcraftapp.com/r/abc-123?from=website');
    expect(buttonSnippet(base)).toContain('href="https://crewcraftapp.com/r/abc-123?from=website"');
  });

  it('includes the credit only when asked', () => {
    expect(buttonSnippet(base)).toContain('>Powered by Toolbelt</a>');
    const without = buttonSnippet({ ...base, credit: false });
    expect(without).not.toContain('Toolbelt');
    expect(without.match(/<a /g)).toHaveLength(1);
  });

  it('is inert HTML: no scripts, and values are escaped', () => {
    const html = buttonSnippet({ ...base, label: '"><script>x</script>' });
    expect(html).not.toContain('<script');
    expect(html).toContain('&quot;&gt;&lt;script&gt;');
  });
});
