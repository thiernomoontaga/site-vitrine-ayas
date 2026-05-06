import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Cloud, Receipt, ShoppingBag, Wrench, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/innovation")({
  head: () => ({
    meta: [
      { title: "Innovation — AYAS Digital" },
      { name: "description", content: "Produits SaaS et solutions cloud développés par AYAS Digital : facturation, e-commerce, outils métiers sur mesure." },
      { property: "og:title", content: "Innovation — AYAS Digital" },
      { property: "og:description", content: "Notre laboratoire produit : SaaS internes, e-commerce, outils métiers." },
    ],
  }),
  component: InnovationPage,
});

const products = [
  { icon: Receipt, title: "Facturation", desc: "Outil de facturation moderne pour PME et indépendants." },
  { icon: ShoppingBag, title: "E-commerce", desc: "Briques cloud prêtes à l'emploi pour bâtir des boutiques performantes." },
  { icon: Wrench, title: "Outils métiers", desc: "Solutions sur mesure pour automatiser vos processus internes." },
  { icon: Cloud, title: "Produits cloud", desc: "Services SaaS conçus pour la fiabilité, la sécurité et l'évolutivité." },
];

function InnovationPage() {
  return (
    <>
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-20 right-10 h-80 w-80 rounded-full bg-accent/30 blur-[120px] animate-float" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 backdrop-blur text-xs text-muted-foreground animate-fade-up">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Pôle 03 — Innovation
          </span>
          <h1 className="mt-6 text-5xl md:text-6xl font-bold tracking-tight max-w-3xl animate-fade-up delay-100">
            Notre <span className="text-gradient">laboratoire</span> produit.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
            Nous développons des solutions SaaS internes et des produits cloud — un axe
            stratégique à moyen et long terme pour AYAS Digital.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.title} className="p-8 rounded-2xl border border-border bg-card hover-lift">
              <p.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border p-12 md:p-16 bg-gradient-to-br from-card via-background to-card">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Une vision <span className="text-gradient">long terme</span>.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Le pôle Innovation construit le portefeuille de produits d'AYAS Digital,
                avec une exigence forte sur l'expérience utilisateur, la sécurité et la
                scalabilité.
              </p>
            </div>
            <div className="flex lg:justify-end">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow">
                Devenir partenaire
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}