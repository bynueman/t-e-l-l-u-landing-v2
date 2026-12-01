interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

const processSteps: readonly ProcessStepItem[] = [
  {
    number: "01",
    title: "Konsultasi",
    description: "Ceritakan tujuan website, profil usaha, serta fungsi yang kamu perlukan agar kami bisa menyarankan ruang lingkup yang tepat.",
  },
  {
    number: "02",
    title: "Penawaran & Kesepakatan",
    description: "Kami siapkan proposal berisi rincian fitur, estimasi waktu pengerjaan, batas revisi, dan skema pembayaran bertahap.",
  },
  {
    number: "03",
    title: "Perancangan Desain",
    description: "Kami menyusun rancangan tampilan sesuai identitas bisnismu. Sesi peninjauan dan revisi dilakukan sesuai cakupan paket yang dipilih.",
  },
  {
    number: "04",
    title: "Pengembangan & Pengujian",
    description: "Website dibangun dengan kode yang rapi, lalu diuji tampilannya di ponsel maupun desktop beserta seluruh formulir dan tautannya.",
  },
  {
    number: "05",
    title: "Peluncuran & Serah Terima",
    description: "Website ditayangkan pada domain aktif dengan sertifikat SSL, disertai serah terima akses dan panduan pengelolaan CMS bila tersedia.",
  },
] as const;

export function TechnologyProcess({
  title = "Alur pengerjaan dari konsultasi hingga tayang.",
}: {
  title?: string;
}) {
  return (
    <section id="process" className="tech-process-section page-container section-space border-t border-line" aria-labelledby="tech-process-heading">
      <div data-reveal className="tech-section-heading">
        <h2 id="tech-process-heading" className="display">
          {title}
        </h2>
      </div>

      <ol data-stagger className="tech-process-timeline" role="list">
        {processSteps.map((step) => (
          <li key={step.number} className="tech-process-card">
            <span className="tech-process-num" aria-hidden="true">{step.number}</span>

            <div className="tech-process-card-body">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
