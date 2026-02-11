import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useSiteContent } from '../hooks/useQueries';
import { BRAND_TOKENS } from './BrandTokens';

export default function WhatsAppFloatingButton() {
  const { data: siteContent } = useSiteContent();

  // Extract WhatsApp phone from contact details or use default
  const whatsappPhone = siteContent?.contactDetails?.match(/\+?\d[\d\s-]+/)?.[0]?.replace(/\s|-/g, '') || BRAND_TOKENS.whatsappPhone;
  const message = encodeURIComponent(BRAND_TOKENS.whatsappMessage);

  const handleClick = () => {
    window.open(`https://wa.me/${whatsappPhone}?text=${message}`, '_blank');
  };

  return (
    <Button
      onClick={handleClick}
      size="icon"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all z-40"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  );
}
