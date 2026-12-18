import { createFileRoute, Link } from "@tanstack/react-router";
import { UserRound, Sparkles, ClipboardCheck, Rocket, ArrowUpRight, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import fotoPrincipal from "@/assets/jadson-notebook.jpg.asset.json";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jadson Fernando — Professor de Tecnologia" },
      { name: "description", content: "Sobre o Prof. Jadson Fernando: educação centrada no aluno, metodologias ativas e avaliação formativa." },
      { property: "og:title", content: "Jadson Fernando — Professor de Tecnologia" },
      { property: "og:description", content: "Educação centrada no aluno, metodologias ativas e avaliação formativa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const portraitRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = portraitRef.current;
    if (image?.complete && image.naturalWidth === 0) {
      image.dataset.fallback = "true";
      image.src = "/jadson-notebook.jpg";
    }
  }, []);
  return (
    <SiteLayout>
      {/* HERO — composição editorial com retrato emoldurado */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-primary/5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-20 sm:pt-20 lg:px-12 lg:pt-24 lg:pb-24">
          <div className="hero-reveal mb-12 flex items-center justify-between gap-6 border-b border-border/60 pb-5 lg:mb-16">
            <div className="font-display text-xs tracking-wider text-primary">
              <span className="text-muted-foreground">//</span> sobre mim
            </div>
            <div className="hidden font-display text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:block">
              Tecnologia da Informação
            </div>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="hero-reveal hero-reveal-delay-1 relative z-10 lg:col-span-6">
              <h1 className="max-w-xl text-balance font-display text-[clamp(2rem,3.15vw,3rem)] font-bold leading-[1.12]">
                Só a <span className="text-primary text-glow">educação</span>{" "}
                transforma uma sociedade, e o único agente desta mudança é o{" "}
                <span className="text-primary text-glow">professor.</span>
              </h1>
              <p className="mt-8 max-w-xl border-l border-border pl-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                <strong className="font-medium text-foreground">Jadson Fernando</strong> é professor de Inovação &amp; Tecnologia, tem atuação
                consolidada na <strong className="font-medium text-foreground">Educação Profissional e Tecnológica</strong> e lidera o{" "}
                <strong className="font-medium text-foreground">Grupo de Educadores Google</strong> na sua rede como{" "}
                <a href="https://sites.google.com/saladeaula.org/geminisummit/mobilizadores/mapa-de-mobilizadores" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-silver/50 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Mobilizador da Google Gemini</a>. O{" "}
                <strong className="font-medium text-foreground">estudante e o seu protagonismo</strong> norteiam o centro da sua metodologia. À frente de
                projetos de <strong className="font-medium text-foreground">ensino e pesquisa</strong>, cria caminhos práticos que preparam estudantes do
                crescimento pessoal à construção de <strong className="font-medium text-foreground">carreiras de impacto</strong>.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/convites" className="inline-flex items-center justify-center gap-2 bg-primary px-7 py-4 font-display text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground glow-sky">
                  Convites para eventos <ArrowUpRight size={14} strokeWidth={1.5} />
                </Link>
                <Link to="/metodologias-ativas" className="inline-flex items-center justify-center gap-2 border border-border px-7 py-4 font-display text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-primary hover:text-primary">
                  Conhecer o método <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="hero-reveal hero-reveal-delay-2 relative lg:col-span-5 lg:col-start-8">
              <figure className="group relative mx-auto max-w-lg lg:max-w-none">
                <div aria-hidden="true" className="absolute -right-4 -top-4 h-24 w-24 border-r border-t border-primary/50" />
                <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-24 w-24 border-b border-l border-primary/50" />
                <div className="relative border border-border bg-card p-2">
                  <img
                    ref={portraitRef}
                    src={fotoPrincipal.url}
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (image.dataset.fallback) return;
                      image.dataset.fallback = "true";
                      image.src = "/jadson-notebook.jpg";
                    }}
                    alt="Jadson Fernando trabalhando no notebook"
                    className="aspect-[4/5] w-full object-cover object-[60%_40%] grayscale-[0.9] contrast-[1.06] brightness-[1.14] transition-all duration-700 ease-out group-hover:scale-[1.015] group-hover:grayscale-[0.7]"
                    loading="eager"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-foreground/10" />
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-x border-b border-border bg-card px-4 py-4">
                  <div className="truncate font-display text-[10px] text-primary">{"{ status: \"online\" }"}</div>
                  <div className="shrink-0 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">CT&I · EPT</div>
                </div>
                <figcaption className="absolute -left-8 bottom-16 hidden rotate-180 font-display text-[9px] uppercase tracking-[0.28em] text-muted-foreground [writing-mode:vertical-rl] sm:block">
                  Ciência · Tecnologia · Inovação
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="hero-reveal hero-reveal-delay-3 mt-20 lg:mt-24">
            <div className="grid grid-cols-2 gap-px border-y border-border bg-border md:grid-cols-4">
              {[
                ["+20", "anos em sala de aula"],
                ["+80", "palestras realizadas"],
                ["+10K", "alunos impactados"],
                ["100%", "centrado no aluno"],
              ].map(([n, l]) => (
                <div key={l} className="bg-background p-6 transition-colors hover:bg-card lg:px-8 lg:py-7">
                  <div className="font-display text-3xl font-bold text-primary md:text-4xl">{n}</div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PILARES — grid quebrado com blocos deslocados */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 py-24 lg:py-32">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4 md:sticky md:top-32 self-start">
              <div className="font-display text-xs tracking-wider text-primary">
                <span className="text-muted-foreground">//</span> ecossistema da aprendizagem
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold mt-6 leading-tight">
                Ecossistema da <span className="text-primary">Aprendizagem</span>
              </h2>
            </div>
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-6">
              {[
                { n: "01", t: "Aluno no centro", d: "Cada decisão pedagógica parte do contexto, do interesse e do ritmo de quem aprende.", icon: UserRound },
                { n: "02", t: "Metodologias ativas", d: "Sala de aula invertida, PBL, peer instruction e gamificação aplicadas ao cotidiano.", icon: Sparkles },
                { n: "03", t: "Avaliação formativa", d: "Avaliar para ensinar — feedback contínuo, devolutivas e rubricas transparentes.", icon: ClipboardCheck },
                { n: "04", t: "Tecnologia & carreira", d: "Inovação aplicada e desenvolvimento pessoal como eixos da formação.", icon: Rocket },
              ].map((p) => (
                <div key={p.n} className="group bg-card border border-border p-8 hover:border-primary/60 transition-colors h-full">
                  <div className="inline-flex items-center justify-center w-12 h-12 border border-primary/40 bg-primary/10 text-primary">
                    <p.icon size={22} strokeWidth={1.5} />
                  </div>
                  <div className="font-display text-sm text-primary mt-5">{`[${p.n}]`}</div>
                  <h3 className="font-display text-xl font-bold mt-4 text-foreground">{p.t}</h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{p.d}</p>
                  <div className="mt-6 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-y border-border bg-card relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
        <div className="mx-auto max-w-5xl px-6 lg:px-12 py-24 lg:py-32 relative">
          <div className="font-display text-xs tracking-wider text-primary">
            <span className="text-muted-foreground">//</span> manifesto
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-6 leading-[1.05] text-balance">
            O que <span className="text-primary">me move_</span>
          </h2>
          <div className="mt-12 space-y-7 text-lg md:text-xl leading-relaxed text-foreground/90 max-w-3xl">
            <p>
              Olhando para trás, percebo que a minha jornada nunca foi apenas sobre computadores,
              códigos ou sistemas; sempre foi sobre <strong className="font-medium">pessoas e transformações</strong>.
              Da monitoria de lógica na FATEC à coordenação de cursos técnicos e superior,
              passando por salas de institutos e universidades, meu propósito central sempre foi
              o mesmo: traduzir a complexidade da tecnologia para abrir portas de oportunidade real.
            </p>
            <p>
              Não acredito em uma educação estática. Por isso, <em>metodologias ativas</em> continuam
              sendo o coração da minha prática pedagógica, mas hoje elas ganharam superpoderes:
              associo-as diretamente ao uso das <strong className="font-medium">Inteligências Artificiais</strong>.
              Como especialista em EPT e multiplicador da Google Gemini Academy, minha missão atual
              é usar ferramentas de tecnologia e inovação para potencializar o protagonismo do aluno,
              personalizando o aprendizado e preparando professores e estudantes para liderarem a
              maior revolução tecnológica da nossa era.
            </p>
            <p>
              A tecnologia avança de forma exponencial, mais o coração da transformação continua
              sendo humano. E eu sigo aqui, na linha de frente, pronto para o próximo código,
              para a próxima aula e para a próxima revolução.
            </p>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-6 lg:px-12 py-24 text-center">
          <div className="font-display text-2xl md:text-4xl font-bold leading-snug text-balance">
            A melhor aula <span className="text-primary">não cabe no plano</span> — ela <span className="text-primary">transborda</span> para a <span className="text-primary">vida do aluno</span>.
          </div>
          <div className="font-display text-xs tracking-wider text-muted-foreground mt-8">— jadson.fernando</div>
        </div>
      </section>

      {/* CTA grid */}
      <section className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { to: "/eventos", k: "agenda", t: "Eventos" },
              { to: "/projetos", k: "trabalhos", t: "Projetos" },
              { to: "/convites", k: "fale comigo", t: "Convites" },
            ].map((c) => (
              <Link key={c.to} to={c.to} className="group bg-card border border-border p-10 hover:border-primary hover:bg-primary/5 transition-colors">
                <div className="font-display text-xs tracking-wider text-muted-foreground group-hover:text-primary">
                  <span className="text-muted-foreground">//</span> {c.k}
                </div>
                <div className="font-display text-3xl font-bold mt-4 flex items-baseline justify-between text-foreground">
                  {c.t} <span className="text-primary group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
