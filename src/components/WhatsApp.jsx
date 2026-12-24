
import { MessageCircle } from "lucide-react";

function WhatsApp() {
  return (
    <a
      className="whatsapp-flotante"
      href="https://wa.me/51999999999"
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}

export default WhatsApp;
