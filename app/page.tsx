"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { domaines, presentation, principes, slogan } from "@/lib/catalogue";

export default function Home() {
  return (
    <main className="relative bg-white min-h-screen">
      
      {/* ==========================================
          1. HERO SECTION (Ultra-Slim & Floating)
          ========================================== */}
      <section className="container mx-auto px-8 md:px-16 lg:px-24 py-8 lg:py-12 border-b border-askia-gray/30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* TEXTE HERO */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4" 
          >
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-askia-blue leading-tight">
              Développement web et <span className="text-askia-teal">logiciels de gestion</span>
            </h1>

            <p className="text-lg text-askia-blue font-medium">{slogan}</p>

            <p className="text-sm md:text-base text-slate-500 max-w-md leading-relaxed font-sans">
              Des sites web professionnels, des applications métier et des solutions de gestion pour accompagner
              les PME, les ONG et les organisations dans leur transformation numérique.
            </p>

            <div className="flex items-center gap-6 pt-2">
              <Link href="/services" className="bg-askia-blue text-white px-7 py-3 rounded-full font-bold hover:shadow-lg transition-all text-sm">
                Nos services
              </Link>
              <Link href="/about" className="text-askia-blue font-bold text-sm hover:text-askia-teal transition-colors">
                Qui sommes-nous ?
              </Link>
            </div>
          </motion.div>

          {/* IMAGE HERO (Flottante à l'infini) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, -15, 0] 
            }}
            transition={{ 
              opacity: { duration: 0.6 },
              scale: { duration: 0.6 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm aspect-video lg:aspect-[1.4] rounded-xl overflow-hidden shadow-2xl border border-askia-gray bg-white">
              <Image 
                src="/about.png"
                alt="Trois professionnels devant des tableaux de bord de gestion"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. DOMAINES D'EXPERTISE */}
      <section className="container mx-auto px-8 md:px-16 lg:px-24 py-16 lg:py-24">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-askia-blue leading-tight mb-10">
          Nos domaines d&apos;expertise
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {domaines.map((d) => (
            <Link
              key={d.id}
              href={`/services#${d.id}`}
              className="rounded-3xl border border-askia-gray p-6 hover:border-askia-teal hover:shadow-lg transition-all"
            >
              <h3 className="text-lg font-bold text-askia-blue mb-2">{d.titreCourt}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{d.resume}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. QUI SOMMES-NOUS */}
      <section className="bg-slate-50 py-16 lg:py-24">
        <div className="container mx-auto px-8 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-askia-blue leading-tight">
              Qui sommes-nous ?
            </h2>
            {presentation.map((texte) => (
              <p key={texte}>{texte}</p>
            ))}
          </div>
          <div>
            <h3 className="font-bold text-askia-blue text-lg mb-6">Notre approche repose sur trois principes</h3>
            <ul className="space-y-5">
              {principes.map((p) => (
                <li key={p.titre} className="border-l-2 border-askia-teal pl-5">
                  <p className="font-bold text-askia-blue">{p.titre}</p>
                  <p className="text-sm text-slate-500">{p.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-32 border-t border-askia-gray/30 overflow-hidden">
  <div className="container mx-auto px-8 md:px-16 lg:px-24">
    
    {/* En-tête de la section */}
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
      <div className="space-y-4">
        <h2 className="text-askia-teal font-bold text-xs uppercase tracking-[0.3em]">
          Portfolio
        </h2>
        <h3 className="font-heading text-3xl md:text-4xl font-bold text-askia-blue leading-tight">
          Nos <span className="text-askia-teal">Réalisations</span>.
        </h3>
      </div>
      <div className="hidden md:flex gap-2">
        <p className="text-slate-400 text-xs italic">Faites défiler pour explorer →</p>
      </div>
    </div>

    {/* Carousel horizontal */}
    <div className="flex overflow-x-auto gap-8 pb-12 scrollbar-hide -mx-4 px-4 snap-x snap-mandatory">
      {[
        {
          cat: "Développement web",
          title: "Serere Voyage",
          image: "/appreservation.jpeg",
          desc: "Application Web pour la réservation des voyages et visa pour l'agence de voyage serereVoyage"
        },
        {
          cat: "Développement web",
          title: "Site Vitrine pour Graphiste",
          image: "/graphiste.png",
          desc: "Site vitrine élegant présentant le graphiste et une galerie de réalisations graphiques et facilitant la collaboration avec ses clients"
        },
        {
          cat: "Data",
          title: "Analyse des données sur les réfugiés au Mali",
          image: "/refugie.jpg",
          desc: "Analyse des données humanitaires(HCR) pour aider les ong à optimiser l'aide humanitaire aux déplacés"
        }
      ].map((project, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className="min-w-[300px] md:min-w-[400px] snap-start group"
        >
          <div className="bg-askia-gray/20 rounded-[2rem] overflow-hidden border border-transparent hover:border-askia-teal/30 transition-all duration-500 hover:shadow-2xl hover:shadow-askia-blue/10">
            {/* Image descriptive */}
            <div className="h-56 overflow-hidden relative">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-askia-blue/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Contenu de la card */}
            <div className="p-8 space-y-4">
              <span className="text-[10px] font-bold text-askia-teal uppercase tracking-widest bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full inline-block">
                {project.cat}
              </span>
              <h4 className="text-xl font-bold text-askia-blue group-hover:text-askia-teal transition-colors duration-300">
                {project.title}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed font-sans line-clamp-2">
                {project.desc}
              </p>
              
              <div className="pt-6 border-t border-askia-gray/50 mt-4 flex justify-end items-center">
                <div className="w-10 h-10 rounded-full bg-askia-blue text-white flex items-center justify-center group-hover:bg-askia-teal transition-all duration-300">
                  <span className="text-lg">→</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

      {/* SECTION TÉMOIGNAGES */}
<section className="bg-askia-gray/10 py-20 lg:py-32 overflow-hidden">
  <div className="container mx-auto px-8 md:px-16 lg:px-24">
    
    {/* En-tête de la section */}
    <div className="mb-16">
      <h2 className="text-askia-teal font-bold text-xs uppercase tracking-[0.3em] mb-4">
        Témoignages
      </h2>
      <h3 className="font-heading text-3xl md:text-4xl font-bold text-askia-blue leading-tight">
        Ce que nos partenaires <br /> <span className="text-askia-teal">disent de nous</span>.
      </h3>
    </div>

    {/* Carousel horizontal des témoignages */}
    <div className="flex overflow-x-auto gap-8 pb-12 scrollbar-hide -mx-4 px-4 snap-x snap-mandatory">
      {[
        {
          name: "Agence SereVoyage",
          role: "Gérant",
          text: "Nous avions besoin d'une solution de réservation moderne pour notre agence de voyage basée à Bamako. AskiaTech a développé une application sur mesure qui a transformé notre façon de travailler",
          initials: "AS"
        },
        {
          name: "Dr Aissata Diallo",
          role: "Doctorante en SST",
          text: "Travailler avec AskiaTech a été déterminant pour la réussite de mon mémoire , plus qu'un encadreur, c'est un expert pédagogue qui sait rendre accessible des sujets complexes avec une patience remarquable. ",
          initials: "AD"
        },
       
      ].map((testimonial, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="min-w-[320px] md:min-w-[450px] snap-start"
        >
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-askia-gray/50 h-full flex flex-col justify-between">
            {/* Icône de citation */}
            <div className="text-askia-teal text-5xl font-serif leading-none mb-6">“</div>
            
            <p className="text-slate-600 italic text-lg leading-relaxed mb-8">
              {testimonial.text}
            </p>

            <div className="flex items-center gap-4 border-t border-askia-gray pt-6">
              {/* Avatar stylisé avec initiales */}
              <div className="w-12 h-12 rounded-full bg-askia-blue flex items-center justify-center text-white font-bold text-sm">
                {testimonial.initials}
              </div>
              <div>
                <h4 className="text-askia-blue font-bold text-base">{testimonial.name}</h4>
                <p className="text-askia-teal text-xs font-medium uppercase tracking-wider">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Indicateur de défilement (visuel uniquement) */}
    <div className="flex gap-2 mt-4 justify-center md:justify-start">
      <div className="h-1 w-12 bg-askia-teal rounded-full"></div>
      <div className="h-1 w-4 bg-askia-blue/20 rounded-full"></div>
      <div className="h-1 w-4 bg-askia-blue/20 rounded-full"></div>
    </div>
  </div>
</section>

    </main>
  );
}