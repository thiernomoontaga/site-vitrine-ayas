import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Code2, Lightbulb, Users, Shield, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] animate-float" />
        <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[120px] animate-float delay-300" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-32 lg:pt-40 lg:pb-44">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 backdrop-blur text-xs text-muted-foreground animate-fade-up">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Entreprise digitale — Conseil, développement & innovation
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] animate-fade-up delay-100">
              Concevons ensemble<br />
              <span className="text-gradient">vos produits numériques</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
              AYAS Digital accompagne les entreprises dans leur transformation numérique :
              cadrage stratégique, développement web/mobile/cloud et innovation SaaS — avec
              rigueur, transparence et qualité.
            </p>

            <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-300">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all duration-300"
              >
                Démarrer un projet
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border bg-card/40 backdrop-blur hover:bg-card transition-colors"
              >
                Découvrir nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Trois pôles, une vision</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            Une approche complète,<br />de l'idée à la mise en production.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Link
              key={p.title}
              to={p.to}
              className="group relative p-8 rounded-2xl border border-border bg-card hover-lift overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <p.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm text-primary">
                En savoir plus
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="relative bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider">Notre culture</p>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
                Rigueur, transparence,<br />qualité.
              </h2>
              <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
                Une équipe cœur restreinte et un réseau élargi de profils qualifiés,
                mobilisables selon les besoins de chaque projet — du junior au senior.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((v) => (
                <div key={v.title} className="p-6 rounded-xl border border-border bg-background/60 backdrop-blur">
                  <v.icon className="h-6 w-6 text-primary" />
                  <h4 className="mt-4 font-semibold">{v.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card to-background p-12 md:p-16 text-center shadow-elegant">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[600px] rounded-full bg-primary/30 blur-[100px]" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Prêt à <span className="text-gradient">accélérer</span> votre projet ?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Échangeons sur vos enjeux et construisons ensemble la prochaine étape.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all"
            >
              Nous contacter
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const pillars = [
  {
    icon: Lightbulb,
    title: "Conseil & prestations",
    desc: "Cadrage fonctionnel et technique, rédaction de cahiers des charges, conception d'architectures et accompagnement stratégique.",
    to: "/services" as const,
  },
  {
    icon: Code2,
    title: "Développement & régie",
    desc: "Solutions web, mobile et cloud. Mise à disposition de profils techniques juniors à seniors, en régie ou au forfait.",
    to: "/services" as const,
  },
  {
    icon: Sparkles,
    title: "Innovation",
    desc: "Produits SaaS internes : facturation, e-commerce, outils métiers sur mesure — un axe stratégique long terme.",
    to: "/innovation" as const,
  },
];

const values = [
  { icon: Shield, title: "Rigueur", desc: "Méthodologie éprouvée et exécution soignée à chaque étape." },
  { icon: Users, title: "Transparence", desc: "Communication claire et reporting régulier tout au long du projet." },
  { icon: Zap, title: "Réactivité", desc: "Une équipe agile capable de mobiliser les bons profils rapidement." },
  { icon: Sparkles, title: "Qualité", desc: "Du code maintenable, testé et documenté pour durer." },
];
