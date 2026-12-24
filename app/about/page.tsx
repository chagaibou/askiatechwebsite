import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import ContactModal from "@/components/ContactModal";
import { ambition, clients, presentation, principes, raisons } from "@/lib/catalogue";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION HERO */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">
            Qui sommes-<span className="text-accent">nous ?</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            {presentation[0]}
          </p>
        </div>
        {/* Décoration de fond */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </section>

      {/* SECTION NOTRE HISTOIRE / MISSION */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
              <Image 
                src="/about.png"
                alt="Trois professionnels devant des tableaux de bord de gestion"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Notre approche</h2>
                <p className="text-slate-600 leading-relaxed text-lg">{presentation[1]}</p>
              </div>
              <ul className="space-y-5">
                {principes.map((p) => (
                  <li key={p.titre} className="flex gap-4">
                    <CheckCircle2 aria-hidden className="text-accent shrink-0" />
                    <div>
                      <p className="font-bold text-primary">{p.titre}</p>
                      <p className="text-sm text-slate-500">{p.texte}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION CHIFFRES CLÉS */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Projets livrés", value: "50+" },
              { label: "Experts Tech", value: "5" },
              { label: "Apprenants formés", value: "200+" },
              { label: "Satisfaction Client", value: "98%" },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-slate-500 font-medium uppercase tracking-tighter">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOS CLIENTS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-3">Nos clients</h2>
          <p className="text-slate-600 mb-10">Nous accompagnons principalement :</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {clients.map((c) => (
              <div key={c.titre} className="rounded-3xl border border-border p-8">
                <h3 className="text-xl font-bold text-primary mb-4">{c.titre}</h3>
                <ul className="space-y-2 text-slate-600 list-disc pl-5 marker:text-accent">
                  {c.elements.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="pb-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Pourquoi choisir AskiaTech ?</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-slate-600">
            {raisons.map((r) => (
              <li key={r} className="flex gap-3">
                <CheckCircle2 aria-hidden className="text-accent shrink-0" />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-lg text-primary leading-relaxed">{ambition}</p>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="container mx-auto px-8 mb-20">
        <div className="bg-askia-teal rounded-[3rem] p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Un projet spécifique en tête ?</h2>
          <p className="mb-8 text-white/80 max-w-xl mx-auto">
            Nos experts sont prêts à concevoir une solution adaptée à vos défis technologiques.
          </p>
          <ContactModal />
        </div>
      </section>
    </div>
  );
}