import { createFileRoute, Link } from "@tanstack/react-router";
import { Lightbulb, Code2, Users, ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — AYAS Digital" },
      { name: "description", content: "Conseil, développement web/mobile/cloud et régie technique. Découvrez les prestations d'AYAS Digital." },
      { property: "og:title", content: "Services — AYAS Digital" },
      { property: "og:description", content: "Conseil, développement et régie : trois manières de collaborer avec AYAS Digital." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Lightbulb,
    title: "Consulting & prestation de services",
    intro: "Nous analysons vos besoins métiers et concevons les fondations de vos projets numériques.",
    items: [
      "Cadrage fonctionnel et technique",
      "Rédaction de cahiers des charges",
      "Conception d'architectures fonctionnelles et techniques",
      "Accompagnement stratégique avant et pendant le développement",
    ],
  },
  {
    icon: Code2,
    title: "Développement & régie",
    intro: "Des équipes techniques pour concevoir, livrer et maintenir vos solutions logicielles.",
    items: [
      "Applications web modernes (React, TypeScript)",
      "Applications mobile multi-plateformes",
      "Architectures cloud et services managés",
      "Régie technique : profils juniors à seniors",
    ],
  },
  {
    icon: Users,
    title: "Mode régie & équipes augmentées",
    intro: "Renforcez ponctuellement vos équipes ou confiez-nous l'intégralité d'un projet.",
    items: [
      "Profils qualifiés et disponibles rapidement",
      "Contribution ponctuelle ou réalisation complète",
      "Engagement sur la qualité et le suivi",
      "Réseau élargi adapté à chaque besoin",
    ],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
          <p className="text-sm font-medium text-primary uppercase tracking-wider animate-fade-up">Services</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight max-w-3xl animate-fade-up delay-100">
            Trois <span className="text-gradient">manières</span> de collaborer.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
            Des prestations modulables, conçues pour s'adapter à la maturité numérique
            et aux contraintes techniques de votre organisation.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 space-y-8">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="group p-8 md:p-12 rounded-3xl border border-border bg-card hover-lift"
          >
            <div className="grid md:grid-cols-3 gap-10">
              <div className="md:col-span-1">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-2xl md:text-3xl font-semibold">{s.title}</h2>
                <p className="mt-3 text-muted-foreground">{s.intro}</p>
                <p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">
                  Pôle 0{i + 1}
                </p>
              </div>
              <ul className="md:col-span-2 grid sm:grid-cols-2 gap-3 content-start">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 p-4 rounded-xl bg-background/60 border border-border/60">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        <div className="pt-10 text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all">
            Discutons de votre projet
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}