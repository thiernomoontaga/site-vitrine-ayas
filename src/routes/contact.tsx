import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageSquare, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AYAS Digital" },
      { name: "description", content: "Échangeons sur vos projets numériques. Contactez l'équipe AYAS Digital." },
      { property: "og:title", content: "Contact — AYAS Digital" },
      { property: "og:description", content: "Parlons de votre projet : conseil, développement ou produit SaaS." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative bg-hero overflow-hidden min-h-[80vh]">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-20 -left-20 h-80 w-80 rounded-full bg-primary/20 blur-[120px] animate-float" />
      <div className="absolute bottom-0 -right-20 h-80 w-80 rounded-full bg-accent/20 blur-[120px] animate-float delay-300" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-sm font-medium text-primary uppercase tracking-wider animate-fade-up">Contact</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight animate-fade-up delay-100">
            Parlons de <span className="text-gradient">votre projet</span>.
          </h1>
          <p className="mt-6 text-muted-foreground text-lg animate-fade-up delay-200">
            Décrivez-nous brièvement vos besoins, nous revenons vers vous sous 48h
            avec une première analyse.
          </p>

          <div className="mt-10 space-y-4 animate-fade-up delay-300">
            <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card/60 backdrop-blur">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium">contact@ayas.digital</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card/60 backdrop-blur">
              <MessageSquare className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Réponse</p>
                <p className="font-medium">Sous 48h ouvrées</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="p-8 md:p-10 rounded-3xl border border-border bg-card shadow-elegant animate-fade-up delay-200"
        >
          {sent ? (
            <div className="text-center py-12">
              <div className="h-14 w-14 mx-auto rounded-full bg-primary/15 grid place-items-center">
                <Send className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Message envoyé</h3>
              <p className="mt-2 text-sm text-muted-foreground">Nous revenons vers vous très vite.</p>
            </div>
          ) : (
            <div className="space-y-5">
              <Field label="Nom complet" name="name" />
              <Field label="Email professionnel" name="email" type="email" />
              <Field label="Entreprise" name="company" />
              <div>
                <label className="block text-sm font-medium mb-2">Votre projet</label>
                <textarea
                  required
                  rows={5}
                  className="w-full rounded-md bg-input/50 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all"
                  placeholder="Décrivez vos besoins, contraintes, échéances…"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all"
              >
                Envoyer le message
                <Send className="h-4 w-4" />
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="w-full rounded-md bg-input/50 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all"
      />
    </div>
  );
}