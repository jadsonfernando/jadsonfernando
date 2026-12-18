import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageShell } from "@/components/SiteLayout";
import { Users, Shuffle, Briefcase, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/comunidade")({
  head: () => ({
    meta: [
      { title: "Comunidade — Jadson Fernando" },
      { name: "description", content: "O GEG Teófilo Otoni promove encontros preparatórios, oficinas e tira-dúvidas em cada etapa." },
      { property: "og:title", content: "Grupo de Educadores Google Brasil - 37ª SRE" },
      { property: "og:description", content: "O GEG Teófilo Otoni promove encontros preparatórios, oficinas e tira-dúvidas em cada etapa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/comunidade" }],
  }),
  component: Page,
});

const cards = [
  {
    icon: Shuffle,
    title: "Aprender juntos",
    body: "Formações, encontros e desafios para explorar Google for Education e Gemini na prática pedagógica.",
  },
  {
    icon: Users,
    title: "Compartilhar práticas",
    body: "Educadores da regional trocam experiências, recursos e soluções reais de sala de aula.",
  },
  {
    icon: Briefcase,
    title: "Inovar na regional",
    body: "Projetos que levam tecnologia, protagonismo e inovação às escolas da Regional de Teófilo Otoni.",
  },
];

function Page() {
  return (
    <SiteLayout>
      <PageShell
        kicker="Comunidade"
        title="Grupo de Educadores Google Brasil - 37ª SRE"
        lede="O GEG Teófilo Otoni promove encontros preparatórios, oficinas e tira-dúvidas em cada etapa."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group bg-card border border-border p-8 hover:border-primary/60 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 border border-primary/40 bg-primary/10 text-primary mb-6">
                <card.icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl text-foreground">{card.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed text-sm">{card.body}</p>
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
