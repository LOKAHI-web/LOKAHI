import Image from "next/image";
import Link from "next/link";

const occasioni = [
    "Compleanno",
    "Anniversario",
    "Matrimonio",
    "Laurea",
    "Natale",
    "Un regalo speciale",
];

export default function GiftCardPage() {
    return (
        <main className="min-h-screen bg-[#fffaf5] text-[#402216]">
            {/* MENU */}
            <header className="px-6 py-6 md:px-12">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <Link
                        href="/"
                        className="text-sm font-bold tracking-[0.3em]"
                    >
                        LOKAHI
                    </Link>

                    <Link
                        href="/#viaggi"
                        className="rounded-full border border-[#402216]/20 px-5 py-3 text-sm font-bold transition hover:bg-[#402216] hover:text-white"
                    >
                        ← Torna ai viaggi
                    </Link>
                </div>
            </header>

            {/* PRESENTAZIONE */}
            <section className="px-6 pb-20 pt-12 md:px-12 md:pt-20">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#d96e24]">
                            Regala un’esperienza
                        </p>

                        <h1 className="mt-6 text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl">
                            Basta regali inutili.
                            Regala qualcosa che lasci il segno
                        </h1>

                        <p className="mt-8 max-w-xl text-lg leading-8 text-[#6d6964] md:text-xl">
                            Regala a una persona speciale la possibilità di vivere un’esperienza
                            fuori dall’ordinario, di staccare dalla routine, sentirsi libera di essere sé stessa
                            in un ambiente queer e collezionare momenti felici che resteranno nei suoi ricordi.
                            Perché gli oggetti si dimenticano, le emozioni no.
                        </p>

                        <a
                            href="mailto:lokahi.form@gmail.com?subject=Richiesta Gift Card LOKAHI"
                            className="mt-10 inline-flex rounded-full bg-[#ef8b43] px-8 py-4 text-lg font-bold transition hover:scale-105 hover:bg-[#402216] hover:text-white"
                        >
                            Scrivici per maggiori informazioni →
                        </a>

                        <p className="mt-4 text-sm text-[#796359]">
                            Successivamente collegheremo qui il Google Form.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-[36px] bg-white p-4 shadow-[0_24px_70px_rgba(64,34,22,0.15)]">
                        <Image
                            src="/gift-card.png"
                            alt="Gift Card LOKAHI – buono regalo viaggio"
                            width={1584}
                            height={999}
                            priority
                            className="h-auto w-full rounded-[26px]"
                        />
                    </div>
                </div>
            </section>

            {/* OCCASIONI */}
            <section className="bg-[#402216] px-6 py-20 text-white md:px-12 md:py-28">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#ef8b43]">
                        Per ogni occasione
                    </p>

                    <h2 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.05em] md:text-6xl">
                        Il regalo giusto per chi sogna di partire.
                    </h2>

                    <div className="mt-12 flex flex-wrap gap-3">
                        {occasioni.map((occasione) => (
                            <span
                                key={occasione}
                                className="rounded-full border border-white/25 bg-white/10 px-6 py-3 font-semibold"
                            >
                                {occasione}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* COME FUNZIONA */}
            <section className="px-6 py-20 md:px-12 md:py-28">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center">
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#d96e24]">
                            Come funziona
                        </p>

                        <h2 className="mt-5 text-4xl font-bold tracking-[-0.05em] md:text-6xl">
                            Semplice, personale, indimenticabile.
                        </h2>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        <div className="rounded-[30px] bg-white p-8 shadow-lg">
                            <span className="text-sm font-bold text-[#d96e24]">
                                01
                            </span>
                            <h3 className="mt-5 text-2xl font-bold">
                                Scegli il valore
                            </h3>
                            <p className="mt-4 leading-7 text-[#6d6964]">
                                Decidi l’importo che desideri regalare alla
                                persona che ami.
                            </p>
                        </div>

                        <div className="rounded-[30px] bg-white p-8 shadow-lg">
                            <span className="text-sm font-bold text-[#d96e24]">
                                02
                            </span>
                            <h3 className="mt-5 text-2xl font-bold">
                                Personalizza il regalo
                            </h3>
                            <p className="mt-4 leading-7 text-[#6d6964]">
                                Indicaci il nome della destinataria e il tuo
                                messaggio speciale.
                            </p>
                        </div>

                        <div className="rounded-[30px] bg-white p-8 shadow-lg">
                            <span className="text-sm font-bold text-[#d96e24]">
                                03
                            </span>
                            <h3 className="mt-5 text-2xl font-bold">
                                Regala la partenza
                            </h3>
                            <p className="mt-4 leading-7 text-[#6d6964]">
                                La Gift Card potrà essere utilizzata per uno dei
                                viaggi LOKAHI disponibili.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mx-auto my-12 max-w-3xl rounded-[30px] border border-[#ef8b43]/30 bg-white px-6 py-7 text-center shadow-lg md:px-10">
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#ef8b43]">
                        Validità
                    </p>

                    <p className="mt-3 text-xl font-bold text-[#402216] md:text-2xl">
                        La Gift Card è valida per 12 mesi
                    </p>

                    <p className="mt-2 text-[#6d6964]">
                        La validità decorre dalla data di acquisto.
                    </p>
                </div>
            </section>

            {/* CHIUSURA */}
            <section className="px-6 pb-12 md:px-12">
                <div className="mx-auto max-w-7xl rounded-[40px] bg-[#ef8b43] px-7 py-16 text-center md:px-16 md:py-24">
                    <p className="text-sm font-bold uppercase tracking-[0.3em]">
                        Pronta a fare un regalo speciale?
                    </p>

                    <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.05em] md:text-6xl">
                        Regala la libertà di partire.
                    </h2>

                    <a
                        href="https://docs.google.com/forms/d/e/1FAIpQLSfdzYEYxyqELyG0FXW4FRiEcIOQHQN95if5oRIH1dPcgHyeOQ/viewform?usp=header"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#ef8b43] px-7 py-4 text-sm font-bold text-[#402216] shadow-2xl transition hover:scale-105 hover:bg-[#402216] hover:text-white md:text-base"
                    >
                        Crea la tua Gift Card →
                    </a>
                </div>
            </section>

            <footer className="bg-[#402216] px-6 py-10 text-center text-sm text-white/65">
                © 2026 LOKAHI · Tutti i diritti riservati
            </footer>
        </main>
    );
}