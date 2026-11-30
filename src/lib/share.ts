/**
 * Send text to WhatsApp. Phones get the share sheet (WhatsApp is on it, and it works offline:
 * WhatsApp sends once there's signal). Elsewhere, wa.me opens WhatsApp Web or the desktop app
 * with the text filled in.
 */
export async function shareToWhatsApp(text: string): Promise<void> {
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  if (coarse && typeof navigator.share === 'function') {
    try {
      await navigator.share({ text });
      return;
    } catch (error) {
      // They closed the share sheet: that's a choice, not a failure.
      if (error instanceof DOMException && error.name === 'AbortError') return;
      // Anything else: fall through to WhatsApp's own link.
    }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

/** Copy text to the clipboard. False when the browser won't allow it. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
