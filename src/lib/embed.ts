/**
 * The "Request service" button a contractor pastes into their own website.
 * Plain HTML with inline styles: no script, nothing to load, works in every
 * site builder that has an HTML block.
 */

export const BUTTON_LABELS = ['Request service', 'Book now', 'Get a quote'] as const;
export type ButtonLabel = (typeof BUTTON_LABELS)[number];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The lead page link, tagged so the inbox can say the lead came from their site. */
export function websiteLeadUrl(leadUrl: string): string {
  return `${leadUrl}?from=website`;
}

export function buttonSnippet({
  leadUrl,
  label,
  accent,
  accentFg,
  credit,
}: {
  leadUrl: string;
  label: string;
  accent: string;
  accentFg: string;
  /** The small visible "Powered by Toolbelt" link. Always the contractor's choice. */
  credit: boolean;
}): string {
  const button =
    `<a href="${esc(websiteLeadUrl(leadUrl))}" target="_blank" rel="noopener" ` +
    `style="display:inline-block;padding:14px 26px;border-radius:8px;background:${esc(accent)};` +
    `color:${esc(accentFg)};font:600 16px/1.2 system-ui,sans-serif;text-decoration:none">${esc(label)}</a>`;
  if (!credit) return button;
  // Brand name only, visible, and removable. Google treats keyword-stuffed or
  // hidden links in embeds as link spam, so never "improve" this anchor text.
  return (
    `<div style="display:inline-block;text-align:center">${button}` +
    `<div style="margin-top:6px"><a href="https://crewcraftapp.com/" ` +
    `style="font:12px system-ui,sans-serif;color:#6b7482;text-decoration:none">Powered by Toolbelt</a></div></div>`
  );
}
