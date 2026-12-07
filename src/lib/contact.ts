export const SITE_URL = "https://emcsolucoes.com.br";
export const WHATSAPP_NUMBER = "5598981271251";
export const WHATSAPP_DISPLAY = "(98) 98127-1251";
export const CONTACT_EMAIL = "contato@emcsolucoes.com.br";
export const GA_MEASUREMENT_ID = "G-8F2N3YCKRG";
// ID do Pixel (conjunto de dados) do Meta, em Gerenciador de Eventos > Fontes de dados.
// Vazio = Pixel desligado. Não é segredo: o ID fica visível no HTML de qualquer site.
export const META_PIXEL_ID = "2068705913822036";
// Contêiner do Google Tag Manager. Vazio = GTM desligado.
// O Pixel do Meta e o GA4 já são carregados direto pelo código (Analytics.tsx):
// não crie tags de Pixel/GA4 no GTM, senão os eventos duplicam.
export const GTM_CONTAINER_ID = "GTM-MG6SHD95";
export const CONSENT_STORAGE_KEY = "emc-cookie-consent";
export const CONSENT_EVENT = "emc-cookie-consent-change";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Quero saber mais sobre as soluções da EMC.";
