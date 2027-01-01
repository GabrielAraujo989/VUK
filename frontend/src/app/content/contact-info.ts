// Dados REAIS de contato da VUK (não fazem parte do conteúdo fictício).

const WHATSAPP_NUMBER = '5516993684078';
const WHATSAPP_MESSAGE = 'Olá, VUK! Vi o site e quero conversar sobre a minha marca.';

export const WHATSAPP = {
  display: '(16) 99368-4078',
  url: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
};
