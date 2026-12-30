'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/213555567890"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 end-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20BD5A] hover:shadow-xl transition-all min-h-[44px] min-w-[44px]"
      aria-label="WhatsApp"
      style={{ animation: 'whatsappPulse 2s infinite' }}
    >
      <MessageCircle className="h-6 w-6" />
      <style jsx>{`
        @keyframes whatsappPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4); }
          50% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
        }
      `}</style>
    </a>
  );
}
