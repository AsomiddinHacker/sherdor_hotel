const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+998991866571';
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@sherdorhotel.uz';
const CONTACT_ADDRESS = process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "Sho'rchi, Surxondaryo";
const CONTACT_WHATSAPP = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || '+998991866571';
const CONTACT_TELEGRAM = process.env.NEXT_PUBLIC_CONTACT_TELEGRAM || 't.me/sherdorhotel';
const CONTACT_INSTAGRAM = process.env.NEXT_PUBLIC_CONTACT_INSTAGRAM || 'https://instagram.com/sherdorhotel';
const CONTACT_FACEBOOK = process.env.NEXT_PUBLIC_CONTACT_FACEBOOK || 'https://facebook.com/sherdorhotel';

const normalizePhone = (value: string) => {
  const trimmed = value.trim();
  const digits = trimmed.replace(/[^+\d]/g, '');
  return digits.startsWith('+') ? digits : `+${digits}`;
};

const normalizeTelValue = (value: string) => {
  const cleaned = value.replace(/[^+\d]/g, '');
  return cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
};

const formatWhatsAppNumber = (value: string) => {
  const cleaned = value.replace(/[^\d]/g, '');
  return cleaned;
};

const buildExternalLink = (value: string, fallback: string) => {
  if (!value) return fallback;
  return value.startsWith('http') ? value : `https://${value}`;
};

export const contactPhone = normalizePhone(CONTACT_PHONE);
export const contactPhoneHref = `tel:${normalizeTelValue(CONTACT_PHONE)}`;
export const contactEmail = CONTACT_EMAIL;
export const contactEmailHref = `mailto:${CONTACT_EMAIL}`;
export const contactAddress = CONTACT_ADDRESS;
export const contactWhatsApp = formatWhatsAppNumber(CONTACT_WHATSAPP);
export const contactWhatsAppHref = `https://wa.me/${contactWhatsApp}?text=Salom! Xona haqida ma'lumot olmoqchiman.`;
export const contactTelegram = CONTACT_TELEGRAM;
export const contactTelegramHref = CONTACT_TELEGRAM.startsWith('http')
  ? CONTACT_TELEGRAM
  : `https://t.me/${CONTACT_TELEGRAM.replace(/^@/, '')}`;
export const contactInstagramHref = buildExternalLink(CONTACT_INSTAGRAM, 'https://instagram.com/sherdorhotel');
export const contactFacebookHref = buildExternalLink(CONTACT_FACEBOOK, 'https://facebook.com/sherdorhotel');

export const contactSocials = [
  { label: 'Instagram', href: contactInstagramHref },
  { label: 'Facebook', href: contactFacebookHref },
  { label: 'Telegram', href: contactTelegramHref },
];
