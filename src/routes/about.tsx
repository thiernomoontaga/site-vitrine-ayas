import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — AYAS Digital" },
      { name: "description", content: "AYAS Digital : structure spécialisée dans les prestations digitales, ancrée dans la rigueur, la transparence et la qualité." },
      { property: "og:title", content: "À propos — AYAS Digital" },
      { property: "og:description", content: "Notre histoire, notre culture et notre organisation." },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "3", label: "pôles complémentaires" },
  { value: "100%", label: "engagement qualité" },
  { value: "Jr → Sr", label: "tous niveaux d'expertise" },
];

function AboutPage() {
  return (
    <>
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
          <p className="text-sm font-medium text-primary uppercase tracking-wider animate-fade-up">À propos</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight max-w-3xl animate-fade-up delay-100">
            Une structure pensée pour <span className="text-gradient">durer</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
            AYAS Digital est une structure spécialisée dans les prestations digitales.
            Nous accompagnons les entreprises dans leur transformation numérique avec
            des solutions adaptées à chaque métier.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="p-8 rounded-2xl border border-border bg-card text-center">
              <div className="text-5xl font-bold text-gradient">{s.value}</div>
              <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-12">
          <div className="p-10 rounded-3xl border border-border bg-card">
            <h2 className="text-2xl font-semibold">Notre organisation</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              AYAS Digital s'appuie sur une équipe cœur restreinte et un réseau élargi de
              profils qualifiés. Cette organisation hybride nous permet de constituer la
              bonne équipe pour chaque projet, sans surdimensionnement ni rigidité.
            </p>
          </div>
          <div className="p-10 rounded-3xl border border-border bg-card">
            <h2 className="text-2xl font-semibold">Notre culture</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Trois valeurs guident notre travail au quotidien :
              <span className="text-foreground font-medium"> rigueur</span> dans la conception et l'exécution,
              <span className="text-foreground font-medium"> transparence</span> dans la communication,
              <span className="text-foreground font-medium"> qualité</span> dans les livrables.
            </p>
          </div>
        </div>

        <div className="mt-20 text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow">
            Travailler avec nous
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}