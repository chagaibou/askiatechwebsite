import { Check, Globe, LayoutDashboard, LifeBuoy, Settings2 } from "lucide-react";
import ContactModal from "@/components/ContactModal";
import { domaines, methode, slogan } from "@/lib/catalogue";

const icones = {
  "sites-web": Globe,
  "applications-metier": LayoutDashboard,
  erp: Settings2,
  maintenance: LifeBuoy,
} as Record<string, typeof Globe>;

const colonnes = ["", "", "md:grid-cols-2", "md:grid-cols-2 lg:grid-cols-3"];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="bg-askia-blue py-16 lg:py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-askia-teal/10 skew-x-12 translate-x-20" />
        <div className="container mx-auto px-6 md:px-16 lg:px-24 relative z-10">
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            Nos <span className="text-askia-teal">domaines d&apos;expertise</span>
          </h1>
          <p className="text-slate-300 max-w-2xl text-lg leading-relaxed">{slogan}</p>
          <nav aria-label="Domaines d'expertise" className="flex flex-wrap gap-3 mt-8">
            {domaines.map((d) => (
              <a
                key={d.id}
                href={`#${d.id}`}
                className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium hover:bg-white hover:text-askia-blue transition-colors"
              >
                {d.titreCourt}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {domaines.map((d, i) => {
        const Icone = icones[d.id];
        return (
          <section
            key={d.id}
            id={d.id}
            className={`scroll-mt-20 py-16 lg:py-20 ${i % 2 ? "bg-slate-50" : "bg-white"}`}
          >
            <div className="container mx-auto px-6 md:px-16 lg:px-24">
              <Icone aria-hidden className="w-10 h-10 text-askia-teal mb-5" />
              <h2 className="font-heading text-2xl md:text-4xl font-bold text-askia-blue mb-4">{d.titre}</h2>
              <p className="text-slate-600 max-w-3xl leading-relaxed mb-10">{d.description}</p>

              <div className={`grid grid-cols-1 gap-6 ${colonnes[d.groupes.length]}`}>
                {d.groupes.map((g) => (
                  <div key={g.titre} className="rounded-3xl border border-askia-gray bg-white p-6 md:p-8">
                    <h3 className="font-bold text-askia-blue text-lg mb-4">{g.titre}</h3>
                    <ul className={`grid gap-3 ${d.groupes.length === 1 ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
                      {g.elements.map((e) => (
                        <li key={e} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                          <Check aria-hidden className="w-4 h-4 mt-0.5 shrink-0 text-askia-teal" />
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {d.note && <p className="text-sm text-slate-500 mt-6 max-w-3xl leading-relaxed">{d.note}</p>}
              {d.objectif && (
                <p className="mt-8 rounded-2xl bg-askia-gray/60 p-5 text-askia-blue leading-relaxed">
                  <strong>Objectif : </strong>
                  {d.objectif}
                </p>
              )}
            </div>
          </section>
        );
      })}

      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-6 md:px-16 lg:px-24">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-askia-blue mb-10">
            Notre méthode de réalisation
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {methode.map((etape, i) => (
              <li key={etape} className="border-t-2 border-askia-teal pt-4">
                <span className="font-heading text-3xl font-bold text-askia-blue">{i + 1}</span>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{etape}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container mx-auto px-6 md:px-8 mb-20">
        <div className="bg-askia-blue rounded-[2rem] p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Un projet en tête ?</h2>
          <p className="mb-8 text-white/80 max-w-xl mx-auto">
            Chaque projet commence par une analyse de vos besoins. Parlons du vôtre.
          </p>
          <ContactModal triggerClassName="bg-white text-askia-blue px-8 py-4 rounded-full font-bold hover:bg-askia-gray transition-colors" />
        </div>
      </section>
    </div>
  );
}
