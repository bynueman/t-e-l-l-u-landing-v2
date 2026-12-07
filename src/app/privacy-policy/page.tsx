import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/layout/legal-document";
import { legalConfig } from "@/config/legal";
import { legal } from "@/i18n/dictionaries/id";

const copy = legal.privacy;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: new URL(legalConfig.privacyPath, legalConfig.siteOrigin) },
  openGraph: { title: copy.title, description: copy.description, type: "website", locale: "id_ID" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title={copy.title}
      introduction={
        <>Kebijakan ini menjelaskan bagaimana <strong>{legalConfig.companyIdentity}</strong> menangani data pribadi saat Anda menggunakan layanan pelanggan TELLU melalui WhatsApp.</>
      }
      sections={[
        {
          id: "data-yang-kami-terima",
          title: copy.received,
          body: <>
            <p>Ketika Anda menghubungi TELLU melalui WhatsApp, kami dapat menerima nomor WhatsApp, nama profil jika tersedia, isi dan waktu percakapan, serta lampiran yang Anda kirim. Untuk memahami permintaan Anda, kami dapat menanyakan nama, nama usaha atau organisasi jika relevan, dan kebutuhan Anda.</p>
            <p>Jangan kirim kata sandi, PIN, kode OTP, atau detail kartu. Jika informasi tambahan diperlukan, kami akan menjelaskan alasannya dan kanal yang sesuai.</p>
          </>,
        },
        {
          id: "tujuan-penggunaan",
          title: copy.purposes,
          body: <>
            <p>Kami menggunakan data untuk menjawab pertanyaan, memahami kebutuhan Anda, memberikan informasi atau penawaran yang Anda minta, mengatur konsultasi, menindaklanjuti layanan, serta menangani keamanan dan keluhan. Jika balasan awal dibantu otomatisasi, Anda tetap dapat meminta untuk berbicara dengan petugas TELLU.</p>
            <p>Penggunaan data mengikuti tujuan dan dasar pemrosesan yang berlaku, misalnya untuk menindaklanjuti permintaan Anda, memenuhi kewajiban hukum, atau berdasarkan persetujuan jika diperlukan. Kami tidak memasukkan Anda ke daftar promosi WhatsApp tanpa persetujuan terpisah. Persetujuan promosi dapat ditarik dengan membalas <strong>STOP</strong> atau menghubungi kami melalui email.</p>
          </>,
        },
        {
          id: "akses-dan-pembagian-data",
          title: copy.sharing,
          body: <p>Data digunakan oleh petugas TELLU yang perlu menangani percakapan atau pengelolaan layanan. WhatsApp dan Meta juga memproses data untuk menyediakan layanan pesan sesuai <a href={legalConfig.whatsappPrivacyUrl}>{copy.whatsappPolicy}</a> dan ketentuan yang berlaku. Jika TELLU menggunakan penyedia teknis untuk menjalankan layanan ini, data dapat diproses sejauh diperlukan untuk fungsi tersebut. Data juga dapat diungkapkan apabila diwajibkan oleh hukum.</p>,
        },
        {
          id: "penyimpanan-dan-penghapusan",
          title: copy.retention,
          body: <p>Kami menyimpan data selama diperlukan untuk menangani permintaan atau hubungan layanan, menyelesaikan keluhan, dan memenuhi kewajiban hukum yang berlaku. Jika data tidak lagi diperlukan, data dihapus atau dianonimkan, kecuali masih ada alasan yang sah untuk menyimpannya.</p>,
        },
        {
          id: "hak-dan-kontak",
          title: copy.rights,
          body: <p>Anda dapat meminta informasi mengenai pemrosesan data Anda, akses, koreksi, pembatasan, atau penghapusan data sesuai ketentuan yang berlaku. Untuk mengirim permintaan, hubungi <a href={legalConfig.privacyMailto}>{legalConfig.privacyEmail}</a> atau baca <Link href={legalConfig.deletionPath}>{copy.deletionLink}</Link>. Kami dapat meminta informasi seperlunya untuk memverifikasi bahwa permintaan berasal dari orang yang berhak.</p>,
        },
      ]}
    />
  );
}
