import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/layout/legal-document";
import { Icon } from "@/components/ui/public-icon";
import { legalConfig } from "@/config/legal";
import { legal } from "@/i18n/dictionaries/id";

const copy = legal.deletion;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: new URL(legalConfig.deletionPath, legalConfig.siteOrigin) },
  openGraph: { title: copy.title, description: copy.description, type: "website", locale: "id_ID" },
};

export default function DataDeletionPage() {
  return (
    <LegalDocument
      title={copy.title}
      introduction={
        <>Gunakan halaman ini untuk meminta <strong>{legalConfig.companyIdentity}</strong> menghapus data pribadi yang TELLU kelola melalui layanan pelanggan WhatsApp.</>
      }
      sections={[
        {
          id: "cara-mengajukan-permintaan",
          title: copy.request,
          body: <>
            <ol>
              <li>Kirim email ke <a href={legalConfig.deletionMailto}>{legalConfig.privacyEmail}</a> dengan subjek <strong>{legalConfig.deletionSubject}</strong>.</li>
              <li>Sertakan nama dan nomor WhatsApp yang Anda gunakan saat menghubungi kami. Jika hanya ingin menghapus data tertentu, jelaskan data yang dimaksud. Jika ingin menghapus seluruh data yang TELLU kelola terkait layanan WhatsApp, nyatakan hal itu.</li>
              <li>Tunggu tanggapan kami melalui email. Jika diperlukan, kami akan meminta verifikasi seperlunya sebelum menindaklanjuti permintaan.</li>
            </ol>
            <p className="legal-note"><strong>Jangan sertakan</strong> OTP, PIN, kata sandi, detail kartu, atau dokumen identitas dalam email awal.</p>
            <a className="button-primary legal-action" href={legalConfig.deletionMailto}>
              {copy.action}
              <Icon name="arrow-up-right" size={16} />
            </a>
          </>,
        },
        {
          id: "setelah-permintaan-kami-terima",
          title: copy.processing,
          body: <p>Kami memeriksa identitas pemohon dan cakupan permintaan, lalu memberi tahu Anda hasilnya. Jika kami perlu mempertahankan data tertentu karena kewajiban hukum atau alasan sah lain yang berlaku, kami akan menjelaskan bagian data yang tidak dapat langsung dihapus dan alasannya sejauh yang dapat kami sampaikan.</p>,
        },
        {
          id: "cakupan-penghapusan",
          title: copy.scope,
          body: <p>Permintaan ini mencakup data di bawah pengelolaan TELLU. Permintaan kepada TELLU tidak menghapus salinan percakapan dari perangkat Anda atau data yang dikelola secara terpisah oleh WhatsApp/Meta. Untuk informasi tentang cara TELLU menggunakan data, lihat <Link href={legalConfig.privacyPath}>{copy.privacyLink}</Link>.</p>,
        },
      ]}
    />
  );
}
