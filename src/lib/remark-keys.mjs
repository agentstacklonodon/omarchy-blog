const KEY_PART =
  /^(Super|Shift|Ctrl|Control|Alt|Return|Enter|Space|Tab|Escape|Esc|Print Screen|Arrow|Arrows|key|[0-9]|[A-Za-z]|F[0-9]{1,2})$/;


const SINGLE_KEYS = /^(Super|Return|Space|Tab|Escape|Print Screen)$/;

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function chordParts(value) {
  const trimmed = value.trim();
  if (SINGLE_KEYS.test(trimmed)) return [trimmed];
  if (!trimmed.includes('+')) return null;
  const parts = trimmed.split(/\s*\+\s*/).filter(Boolean);
  if (parts.length < 2 || !parts.every((part) => KEY_PART.test(part))) return null;
  return parts;
}

function keysHtml(parts) {
  const keys = parts
    .map((part, index) => {
      const key = `<kbd>${escapeHtml(part)}</kbd>`;
      return index === 0 ? key : `<span class="key-plus" aria-hidden="true">+</span>${key}`;
    })
    .join('');
  return `<span class="keys">${keys}</span>`;
}

function walk(node) {
  if (!node || !Array.isArray(node.children)) return;
  node.children = node.children.map((child) => {
    if (child.type === 'inlineCode') {
      const parts = chordParts(child.value);
      if (parts) return { type: 'html', value: keysHtml(parts) };
    }
    walk(child);
    return child;
  });
}

export function remarkKeys() {
  return (tree) => walk(tree);
}
