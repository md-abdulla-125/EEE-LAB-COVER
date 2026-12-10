/**
 * Reliable client-side file download helpers compatible with desktop,
 * mobile browsers, and sandboxed iframe preview environments.
 */

export function sanitizeFilename(name: string, fallback = 'document.pdf'): string {
  const cleaned = name
    .trim()
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '_')
    .replace(/\s+/g, ' ');
  return cleaned || fallback;
}

export function sanitizeFilenamePart(value: string | undefined | null, fallback: string): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return fallback;
  const cleaned = trimmed.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_').replace(/^_+|_+$/g, '');
  return cleaned || fallback;
}

export function normalizePdfFilename(input: string, fallback: string): string {
  const safeFallback = /\.pdf$/i.test(fallback) ? fallback : `${fallback}.pdf`;
  const trimmed = sanitizeFilename(input, safeFallback);
  if (!trimmed || trimmed === '.pdf') {
    return safeFallback;
  }
  return /\.pdf$/i.test(trimmed) ? trimmed.replace(/\.pdf$/i, '.pdf') : `${trimmed}.pdf`;
}

export function bytesToPdfBlob(bytes: Uint8Array): Blob {
  // Always copy view bounds via new Uint8Array(bytes) so non-zero byteOffset
  // or larger underlying ArrayBuffers never corrupt the generated PDF.
  return new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
}

export function downloadBlob(blob: Blob, fileName: string): void {
  const safeName = sanitizeFilename(fileName, 'download');
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.style.display = 'none';
  anchor.href = url;
  anchor.download = safeName;
  anchor.rel = 'noopener noreferrer';

  document.body.appendChild(anchor);
  anchor.click();

  // Keep the anchor & blob URL alive briefly for mobile browsers / download managers
  setTimeout(() => {
    if (anchor.parentNode) {
      anchor.parentNode.removeChild(anchor);
    }
    URL.revokeObjectURL(url);
  }, 15000);
}
