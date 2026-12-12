import { MessageCircle } from 'lucide-react';
import { siteData } from '../data/siteData';
export default function WhatsAppButton() {
  return (
    <a
      className="chat-link"
      href={siteData.whatsappUrl}
      aria-label="Chat with Wyklive on WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={21} />
    </a>
  );
}
