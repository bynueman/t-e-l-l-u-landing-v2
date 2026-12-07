const companyName = "PT Tellu Teknologi Utama";
const privacyEmail = "cs@tellu.co.id";
const deletionSubject = "Permintaan Penghapusan Data WhatsApp";

export const legalConfig = {
  companyName,
  companyIdentity: `${companyName} (TELLU)`,
  siteOrigin: "https://tellu.co.id",
  privacyPath: "/privacy-policy",
  deletionPath: "/data-deletion",
  whatsappPrivacyUrl: "https://www.whatsapp.com/legal/privacy-policy",
  privacyEmail,
  privacyMailto: `mailto:${privacyEmail}`,
  deletionSubject,
  deletionMailto: `mailto:${privacyEmail}?subject=${encodeURIComponent(deletionSubject)}`,
} as const;
