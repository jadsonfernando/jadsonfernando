import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageShell } from "@/components/SiteLayout";
import { Users, BookOpen, Sparkles, Heart, ArrowRight } from "lucide-react";
import gegBrasil from "@/assets/geg-brasil-comunidade.png.asset.json";

const introduction = "Os GEGs (Grupos de Educadores Google) são comunidades de educadores que aprendem, compartilham e inspiram uns aos outros para atender às necessidades dos alunos por meio de soluções tecnológicas, dentro e fora da sala de aula.";

export const Route = createFileRoute("/comunidade")({
  head: () => ({
    meta: [
      { title: "GEG Teófilo Otoni — Jadson Fernando" },
      { name: "description", content: introduction },
      { property: "og:title", content: "GEG Teófilo Otoni" },
      { property: "og:description", content: introduction },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/comunidade" }],
  }),
  component: Page,
});

const cards = [
  {
    icon: Users,
    title: "Para professores por professores",
  },
  {
    icon: BookOpen,
    title: "Promovem o letramento digital e as tecnologias do Google no processo de aprendizagem",
  },
  {
    icon: Sparkles,
    title: "Conectam, informam e inspiram professores",
  },
  {
    icon: Heart,
    title: "São divertidos 😍",
  },
];

function Page() {
  return (
    <SiteLayout>
      <PageShell
        kicker="Comunidade"
        title="GEG Teófilo Otoni"
        lede={introduction}
        headerAside={
        <figure className="flex items-center justify-center border-y border-border/60 py-8 lg:border-y-0 lg:border-l lg:pl-8">
          <img
            src={gegBrasil.url}
            alt="Grupo de Educadores Google Brasil — Colabore, Aprenda, Compartilhe, Inspire"
            width={1017}
            height={593}
            fetchPriority="high"
            className="mx-auto h-auto w-full max-w-[280px] opacity-90 sm:max-w-[320px]"
          />
        </figure>
        }
      >
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group bg-card border border-border p-8 hover:border-primary/60 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 border border-primary/40 bg-primary/10 text-primary mb-6">
                <card.icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-lg md:text-xl leading-relaxed text-foreground">{card.title}</h3>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-primary/50 via-primary/20 to-primary/50 p-px glow-sky">
          <div className="bg-card p-10 md:p-14 text-center">
            <h2 className="font-display text-2xl md:text-3xl text-foreground">
              QUERO SER PARTE
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Entre para o grupo de educadores Google e comece a interagir com outros educadores da sua região.
            </p>
            <a
              href="https://chat.whatsapp.com/CwvGn9kLCS046fhd5vc2D0"
              className="inline-flex items-center gap-3 mt-8 border border-primary/40 bg-primary/10 text-primary px-8 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              ENTRAR NO GRUPO
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </PageShell>
    </SiteLayout>
  );
}
