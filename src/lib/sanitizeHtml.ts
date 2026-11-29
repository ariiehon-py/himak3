const ALLOWED_TAGS = new Set([
  'P',
  'BR',
  'STRONG',
  'B',
  'EM',
  'I',
  'U',
  'S',
  'STRIKE',
  'H2',
  'H3',
  'UL',
  'OL',
  'LI',
  'BLOCKQUOTE',
  'FOOTER',
  'CITE',
  'A',
  'DIV',
  'SPAN',
]);

export function sanitizeArticleHtml(dirty: string): string {
  if (typeof window === 'undefined' || !dirty) return '';
  const parser = new DOMParser();
  const doc = parser.parseFromString(dirty, 'text/html');

  const cleanNode = (node: Node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        if (!ALLOWED_TAGS.has(el.tagName)) {
          if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') {
            el.remove();
            continue;
          }
          const fragment = doc.createDocumentFragment();
          while (el.firstChild) fragment.appendChild(el.firstChild);
          el.replaceWith(fragment);
          cleanNode(node);
          continue;
        }

        // Preserve safe text-align & safe margin-left (for indent) while stripping unsafe styles/attributes
        const rawAlign = el.getAttribute('align')?.toLowerCase() || '';
        const rawStyle = el.getAttribute('style') || '';
        let safeTextAlign = '';
        if (['left', 'center', 'right', 'justify'].includes(rawAlign)) {
          safeTextAlign = rawAlign;
        }
        const alignMatch = rawStyle.match(/text-align\s*:\s*(left|center|right|justify)/i);
        if (alignMatch) {
          safeTextAlign = alignMatch[1].toLowerCase();
        }
        const marginMatch = rawStyle.match(/margin-left\s*:\s*(\d{1,3}px)/i);
        const safeMarginLeft = marginMatch ? marginMatch[1] : '';

        // Strip all attributes except safe href/target/rel on <a>
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          if (el.tagName === 'A' && name === 'href') {
            const val = attr.value.trim();
            if (!/^https?:\/\//i.test(val) && !val.startsWith('/') && !val.startsWith('mailto:')) {
              el.removeAttribute(attr.name);
            }
          } else if (el.tagName === 'A' && (name === 'target' || name === 'rel')) {
            // keep
          } else {
            el.removeAttribute(attr.name);
          }
        }

        const safeStyles: string[] = [];
        if (safeTextAlign) safeStyles.push(`text-align: ${safeTextAlign}`);
        if (safeMarginLeft) safeStyles.push(`margin-left: ${safeMarginLeft}`);
        if (safeStyles.length > 0) {
          el.setAttribute('style', safeStyles.join('; '));
        }

        if (el.tagName === 'A' && el.getAttribute('href')) {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noreferrer noopener');
        }

        cleanNode(el);
      }
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}

export function stripHtmlToText(html: string): string {
  if (typeof window === 'undefined' || !html) return '';
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}
