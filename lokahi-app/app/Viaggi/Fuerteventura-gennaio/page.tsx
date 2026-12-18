import Link from "next/link";

const waitlistLink =
  "https://docs.google.com/forms/d/e/1FAIpQLScy2OaCKh1EJCoa37mY-43ilQyZfKj7D9snT-cIyAVGiTV3Hg/viewform?usp=publish-editor";

export default function FuerteventuraGennaioPage() {
  return (
    <main className="min-h-screen bg-[#fffaf5] text-[#402216]">
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1400&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101c24]/95 via-[#173a4a]/55 to-[#101c24]/25" />

        <Link
          href="/#viaggi"
          className="absolute left-6 top-6 z-20 rounded-full border border-white/40 bg-black/20 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#402216]"
        >
          ← Tutti i viaggi
        </Link>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 text-center text-white md:px-12 md:pb-24">
          <div className="mx-auto mb-12 w-fit rotate-[-6deg] rounded-xl bg-[#ef8b43] px-8 py-5 text-3xl font-black tracking-[0.18em] text-[#402216] shadow-2xl md:text-5xl">
            SOLD OUT
          </div>

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#ffc078] md:text-lg">
            6 gennaio – 12 gennaio 2027
          </p>

          <h1 className="mt-5 text-5xl font-bold leading-none tracking-[-0.06em] md:text-8xl">
            Surf Week Fuerteventura
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-white/85 md:text-2xl">
            Una settimana tra oceano, surf, surf skate, trekking, natura e
            nuove amicizie queer.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 text-center md:px-12 md:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#d96e24]">
            Viaggio al completo
          </p>

          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-[-0.05em] md:text-7xl">
            I posti sono terminati.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#6d6964] md:text-xl">
            Questo viaggio è ufficialmente sold out. Puoi però iscriverti alla
            lista d’attesa: ti contatteremo se dovesse liberarsi un posto.
          </p>

          <a
            href={waitlistLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex rounded-full bg-[#ef8b43] px-8 py-4 text-lg font-bold text-[#402216] transition hover:scale-105 hover:bg-[#402216] hover:text-white"
          >
            Iscriviti alla lista d’attesa →
          </a>
        </div>
      </section>
    </main>
  );
}