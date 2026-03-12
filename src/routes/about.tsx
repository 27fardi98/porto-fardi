import { createFileRoute } from '@tanstack/react-router'

const CAKE_CV_URL = 'https://www.cake.me/resumes/s--xyim-Dn7oo-uvTvfZY8dAg--/fardiansyah-34e6a7'
const LINKEDIN_URL = 'https://www.linkedin.com/in/fardi-ansyah-282a991bb/'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">About</p>
        <h1 className="display-title mb-3 text-4xl font-bold text-(--sea-ink) sm:text-5xl">
          Memadukan IT Support &amp; Frontend.
        </h1>
        <p className="m-0 max-w-3xl text-base leading-8 text-(--sea-ink-soft)">
          Saya memulai karier sebagai Technical Support Staff, menangani
          infrastruktur, troubleshooting, dan keamanan jaringan di lingkungan
          produksi. Dari sana, saya banyak belajar tentang cara kerja sistem di
          balik layar dan pentingnya dokumentasi, kolaborasi, serta komunikasi
          yang jelas dengan user.
        </p>
        <p className="m-0 mt-4 max-w-3xl text-base leading-8 text-(--sea-ink-soft)">
          Perjalanan tersebut membawa saya ke dunia frontend development, di mana
          saya sekarang membangun antarmuka web dan mobile menggunakan React,
          TypeScript, Next.js, Expo React Native, dan Tailwind CSS. Saya
          menikmati proses mengubah kebutuhan bisnis menjadi UI yang intuitif,
          mudah dipakai, dan performa tetap terjaga di berbagai perangkat.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--sea-ink-soft)">
          CV lengkap (pengalaman, sertifikasi, data pribadi) tersedia di{' '}
          <a href={CAKE_CV_URL} target="_blank" rel="noopener noreferrer" className="text-(--lagoon-deep) underline underline-offset-4">
            Cake
          </a>
          {' '}dan profil profesional di{' '}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-(--lagoon-deep) underline underline-offset-4">
            LinkedIn
          </a>
          .
        </p>
      </section>

      <section className="island-shell mt-8 rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-3">Pengalaman Kerja</p>
        <div className="space-y-6">
          <div>
            <h2 className="mb-1 text-lg font-semibold text-(--sea-ink)">Frontend Developer · IFCA Indonesia - PT IFCA Property365 Indonesia</h2>
            <p className="m-0 text-sm text-(--sea-ink-soft)">Februari 2024 – Sekarang</p>
            <ul className="m-0 mt-2 list-disc space-y-1 pl-5 text-sm text-(--sea-ink-soft)">
              <li>Membangun UI responsif dengan HTML5, CSS, JavaScript, React.js, dan Next.js; fokus aksesibilitas dan kompatibilitas lintas browser.</li>
              <li>Berkolaborasi dengan backend untuk integrasi REST API dan alur data yang mulus.</li>
              <li>Membangun aplikasi mobile cross-platform dengan Expo React Native; UI/UX intuitif dan optimasi performa.</li>
              <li>Mendesain dan memprototipe antarmuka di Figma; menyelaraskan umpan balik stakeholder dengan tujuan bisnis.</li>
              <li>Testing dan debugging untuk mengatasi masalah kompatibilitas di berbagai browser (Chrome, Safari, Firefox) dan perangkat.</li>
              <li>Dokumentasi proses teknis dan struktur codebase untuk knowledge sharing di tim.</li>
              <li>Menerapkan tools modern (Tailwind CSS, Zustand, TanStack) untuk efisiensi pengembangan.</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-1 text-lg font-semibold text-(--sea-ink)">Technical Support Staff · IFCA Indonesia - PT IFCA Property365 Indonesia</h2>
            <p className="m-0 text-sm text-(--sea-ink-soft)">Agustus 2018 – Januari 2024</p>
            <ul className="m-0 mt-2 list-disc space-y-1 pl-5 text-sm text-(--sea-ink-soft)">
              <li><strong>Infrastruktur &amp; Troubleshooting:</strong> Mendiagnosis dan menyelesaikan masalah hardware/software (Windows/macOS); otomasi maintenance dengan PowerShell; mengelola keamanan jaringan dan endpoint (Bitdefender, Sentinel One, ESET).</li>
              <li><strong>Asset &amp; Vendor:</strong> Mengelola inventaris IT 100+ perangkat; negosiasi perpanjangan lisensi (Microsoft 365, Adobe, Google, ESET) hingga 15% lebih hemat per tahun.</li>
              <li><strong>Dokumentasi &amp; Kolaborasi:</strong> Knowledge base troubleshooting; pelatihan keamanan siber; koordinasi dengan DevOps untuk monitoring server dan penanganan insiden.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="island-shell mt-8 rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">Pendidikan</p>
        <p className="m-0 text-base text-(--sea-ink-soft)">
          <strong className="text-(--sea-ink)">STMIK Indonesia</strong> — S1 Sistem Komputer (IPK 3,45), 2015–2019.
        </p>
      </section>

      <section className="island-shell mt-8 rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">Keterampilan</p>
        <p className="m-0 text-sm text-(--sea-ink-soft)">
          Help Desk Support, Networking, IT Support, Troubleshooting, Operating Systems, DevOps, Front-End Development, Programming Languages, Design Graphics, Design Thinking, UI/UX Design, Multimedia Production.
        </p>
      </section>

      <section className="island-shell mt-8 rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">Bahasa</p>
        <ul className="m-0 list-disc space-y-1 pl-5 text-sm text-(--sea-ink-soft)">
          <li>Indonesia — Native / Bilingual</li>
          <li>Sunda — Native / Bilingual</li>
          <li>Inggris — Fluent</li>
          <li>Melayu — Professional</li>
        </ul>
      </section>

      <section className="island-shell mt-8 rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">Kontak</p>
        <p className="m-0 text-sm text-(--sea-ink-soft)">
          Jakarta, Indonesia ·{' '}
          <a href="mailto:[email protected]" className="text-(--lagoon-deep) underline underline-offset-4">[email protected]</a>
          {' · '}
          <a href="tel:+6285881119100" className="text-(--lagoon-deep) underline underline-offset-4">+62 858 8111 9100</a>
          . CV lengkap:{' '}
          <a href={CAKE_CV_URL} target="_blank" rel="noopener noreferrer" className="text-(--lagoon-deep) underline underline-offset-4">
            Cake
          </a>
          .
        </p>
      </section>
    </main>
  )
}
