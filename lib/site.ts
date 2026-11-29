// Dados de contato e helpers usados em todo o site.

export const WHATSAPP_NUMBER = "5516981367602";
export const WHATSAPP_DISPLAY = "(16) 98136-7602";
export const EMAIL = "caelfigueira@gmail.com";

export const INSTAGRAM = {
  cael: "https://www.instagram.com/satigrafia",
  cato: "https://www.instagram.com/catomidias_",
};

export const CATO_SITE = "https://realliving.website";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#bastidores", label: "Sites & IA" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];
