import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '923157188060';
  const message = encodeURIComponent('Hello Wyklive Agency, I would like to discuss a project with CEO Muhammad Nazam Ud deen.');
  const url = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect on WhatsApp"
      style={{
        position: 'fixed',
        bottom: '1.8rem',
        right: '1.8rem',
        zIndex: 999,
        background: 'var(--primary)',
        color: '#ffffff',
        padding: '0.85rem 1.4rem',
        borderRadius: '9999px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        boxShadow: '0 6px 18px rgba(0, 0, 0, 0.45)',
        fontWeight: 700,
        fontSize: '0.92rem',
        textDecoration: 'none',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        transition: 'background-color 0.15s ease, transform 0.15s ease'
      }}
      className="whatsapp-float"
    >
      <MessageSquare size={20} />
      <span>Consult on WhatsApp</span>
      <style>{`
        .whatsapp-float:hover {
          background-color: var(--primary-hover) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </a>
  );
}
