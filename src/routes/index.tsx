import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Portfolio })

function Portfolio() {
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]" />
        <p className="island-kicker mb-3">Jakarta, Indonesia</p>
        <h1 className="display-title mb-3 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-(--sea-ink) sm:text-6xl">
          Fardiansyah
        </h1>
        <p className="mb-2 max-w-2xl text-base font-medium text-(--sea-ink) sm:text-lg">
          Frontend Developer (React/JavaScript) · IT Support Specialist · Multimedia Creator · PC Hardware &amp; Gaming Tech
        </p>
        <p className="mb-6 max-w-2xl text-base text-(--sea-ink-soft) sm:text-lg">
          Dengan latar belakang IT Support, saya terbiasa menyelesaikan masalah di lingkungan bertekanan tinggi—dari debugging jaringan hingga optimasi performa sistem. Fondasi itu membawa saya ke frontend development: membangun aplikasi web yang berpusat pada pengguna dengan React, TypeScript, dan Tailwind CSS. Saya senang menjembatani ranah teknis dan kreatif, mengubah masukan user menjadi kode yang rapi dan berkolaborasi dengan tim lintas fungsi untuk mengurai masalah kompleks. Bagi saya, software yang baik dimulai dari memahami perspektif yang beragam; karena itu saya mengutamakan komunikasi terbuka dan umpan balik berkelanjutan di setiap proyek.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://www.cake.me/resumes/s--xyim-Dn7oo-uvTvfZY8dAg--/fardiansyah-34e6a7"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] px-5 py-2.5 text-sm font-semibold text-[var(--lagoon-deep)] no-underline transition hover:-translate-y-0.5 hover:bg-[rgba(79,184,178,0.24)]"
          >
            Lihat CV di Cake
          </a>
          <a
            href="https://www.linkedin.com/in/fardi-ansyah-282a991bb/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[rgba(23,58,64,0.2)] bg-white/50 px-5 py-2.5 text-sm font-semibold text-(--sea-ink) no-underline transition hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)]"
          >
            LinkedIn
          </a>
          <a
            href="/about"
            className="rounded-full border border-[rgba(23,58,64,0.2)] bg-white/50 px-5 py-2.5 text-sm font-semibold text-(--sea-ink) no-underline transition hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)]"
          >
            Tentang Saya
          </a>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [
            'Front-End Development',
            'Membangun UI responsif dengan React, JavaScript/TypeScript, Next.js, dan Tailwind; integrasi REST API dan fokus pada aksesibilitas serta kompatibilitas lintas browser.',
          ],
          [
            'UI/UX Design, Design Thinking',
            'Mendesain dan memprototipe antarmuka di Figma; menggabungkan umpan balik stakeholder dengan tujuan bisnis dan pengalaman pengguna.',
          ],
          [
            'IT Support, Troubleshooting',
            'Help desk, jaringan, sistem operasi; troubleshooting hardware/software (Windows/macOS), keamanan endpoint, dan kolaborasi dengan DevOps.',
          ],
          [
            'Multimedia, Design Graphics',
            'Produksi multimedia dan design graphics, serta eksplorasi tools modern (Tailwind, Zustand, TanStack) untuk efisiensi pengembangan.',
          ],
        ].map(([title, desc], index) => (
          <article
            key={title}
            className="island-shell feature-card rise-in rounded-2xl p-5"
            style={{ animationDelay: `${index * 90 + 80}ms` }}
          >
            <h2 className="mb-2 text-base font-semibold text-(--sea-ink)">
              {title}
            </h2>
            <p className="m-0 text-sm text-(--sea-ink-soft)">{desc}</p>
          </article>
        ))}
      </section>

      <section className="island-shell mt-8 rounded-2xl p-6">
        <p className="island-kicker mb-2">Ringkasan</p>
        <ul className="m-0 list-disc space-y-2 pl-5 text-sm text-(--sea-ink-soft)">
          <li>
            Frontend Developer di IFCA Indonesia (Feb 2024–sekarang); sebelumnya Technical Support Staff (Agt 2018–Jan 2024). Total pengalaman IT lebih dari 6 tahun.
          </li>
          <li>
            S1 Sistem Komputer, STMIK Indonesia (IPK 3,45). Sertifikasi antara lain Full Stack JavaScript (ITBOX), Fundamental UI/UX (Coding Studio), dan Belajar Dasar Pemrograman Web/JavaScript (Dicoding).
          </li>
          <li>
            Bahasa: Indonesia &amp; Sunda (native), Inggris (fluent), Melayu (professional). CV lengkap tersedia di{' '}
            <a
              href="https://www.cake.me/resumes/s--xyim-Dn7oo-uvTvfZY8dAg--/fardiansyah-34e6a7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--lagoon-deep) underline underline-offset-4"
            >
              Cake
            </a>
            .
          </li>
        </ul>
      </section>
    </main>
  )
}
