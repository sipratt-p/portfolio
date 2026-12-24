'use client';
import { useState } from 'react';

/** Copies `text`; says so on the button and to screen readers. Without clipboard access it selects the text to copy by hand. */
export default function CopyButton({ text, label, select = 'bib' }: { text: string; label: string; select?: string }) {
  const [said, setSaid] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(text); setSaid('Copied'); dispatchEvent(new Event('sp:cite')); }
    catch {
      const el = document.getElementById(select);
      if (el) getSelection()?.selectAllChildren(el);
      setSaid('Selected, now press Ctrl+C');
    }
    setTimeout(() => setSaid(''), 2500);
  }
  return <button type="button" className="btn" onClick={copy}><span aria-live="polite">{said || label}</span></button>;
}
