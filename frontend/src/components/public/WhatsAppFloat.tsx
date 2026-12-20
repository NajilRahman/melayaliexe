import React from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloat({ whatsappNumber = '919999999999' }: { whatsappNumber?: string }) {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Malayali.exe! I visited your website and want to discuss a website/software project.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Malayali.exe"
      className="clay-lime clay-press fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
