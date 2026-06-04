import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const msg = encodeURIComponent("Hola, deseo solicitar información sobre sus servicios de ingeniería y construcción.");
  return (
    <a
      href={`https://wa.me/51923270325?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <MessageCircle size={26} className="relative" />
    </a>
  );
}
