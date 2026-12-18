// Escape text and wrap any [square bracket] placeholder in a highlighted span.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const ph = (s: string) => esc(s).replace(/(\[[^\]]+\])/g, '<span class="ph">$1</span>');
