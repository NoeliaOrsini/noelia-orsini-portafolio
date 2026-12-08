import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Github, Linkedin, ArrowUpRight, Menu, X } from "lucide-react";
import iaBalanza from "@/assets/ia-balanza.png";
import { SplashScreen } from "@/components/SplashScreen";
import {
  proyectos,
  hardSkills,
  softSkills,
  certificaciones,
  LINKEDIN_URL,
  GITHUB_URL,
} from "@/components/portfolio-data";

const URL_BASE = "https://noelia-orsini-portafolio.lovable.app";
const IMAGEN_SOCIAL =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/tRlVj1AjH2UrlR5oBu2mtN5elbC2/social-images/social-1785284352638-PORTAFOLIO_.webp";

const TITULO = "Noelia Orsini | Abogada, IA, Compliance y Automatización QA";
const DESC =
  "Abogada y desarrolladora back-end: soluciones con IA, agentes RAG, compliance y automatización QA desde Argentina para clientes internacionales.";

const persona = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Noelia Orsini",
  jobTitle: "Desarrolladora Back-End, profesional en Automatización QA, Abogada y Consultora Psicológica",
  description: DESC,
  url: `${URL_BASE}/`,
  address: { "@type": "PostalAddress", addressCountry: "AR" },
  areaServed: ["Argentina", "Internacional"],
  knowsAbout: [
    "Desarrollo back-end",
    "Agentes de IA",
    "Arquitectura RAG",
    "Automatización de procesos",
    "Make",
    "Compliance legal",
    "Automatización QA",
    "Selenium WebDriver",
    "Pytest",
    "Human-in-the-Loop",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Soluciones tecnológicas con IA",
        serviceType: "Agentes de IA, arquitecturas RAG y automatización de procesos",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Compliance tecnológico",
        serviceType: "Automatización de análisis legal, privacidad y supervisión humana",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Automatización QA",
        serviceType: "Pruebas automatizadas web y de API con integración continua",
      },
    },
  ],
  sameAs: [LINKEDIN_URL, GITHUB_URL],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESC },
      {
        name: "google-site-verification",
        content: "J4BeIWa8KiYcqohWLJp-2yL1zSpQn-1mIXJf9HuewrQ",
      },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${URL_BASE}/` },
      { property: "og:image", content: IMAGEN_SOCIAL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: IMAGEN_SOCIAL },
    ],
    links: [{ rel: "canonical", href: `${URL_BASE}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(persona) }],
  }),
  component: Index,
});

const secciones = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "certificaciones", label: "Certificaciones" },
  { id: "contacto", label: "Contacto" },
];

function Nav() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 md:flex md:justify-between">
        <a href="#inicio" className="min-w-0 truncate font-display text-lg font-bold tracking-widest">
          <span className="text-gradient"></span>
          <span className="ml-2 text-sm font-normal tracking-normal text-muted-foreground">
            Noelia Orsini
          </span>
        </a>
        <ul className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {secciones.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="transition-colors hover:text-teal">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label="Abrir menú"
          onClick={() => setAbierto((v) => !v)}
          className="shrink-0 rounded-md border border-border p-2 text-foreground md:hidden"
        >
          {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {abierto && (
        <ul className="border-t border-border bg-background px-5 py-3 text-sm md:hidden">
          {secciones.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => setAbierto(false)}
                className="block py-2 text-muted-foreground transition-colors hover:text-teal"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

function Titulo({ children, kicker }: { children: string; kicker: string }) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-gold">{kicker}</p>
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{children}</h2>
      <div className="mt-4 h-px w-24 bg-linear-to-r from-gold to-teal" />
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SplashScreen />
      <Nav />

      <main>
        <section
          id="inicio"
          className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 pb-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-32 size-[34rem] rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--gradient-hero)" }}
          />
          <div className="mx-auto max-w-6xl animate-rise text-center">
            <img
              src={iaBalanza}
              alt="Ilustración de una mano robótica de IA sosteniendo una balanza de la justicia con detalles de circuitos"
              width={1024}
              height={1024}
              className="mx-auto mb-6 h-44 w-auto opacity-90 sm:h-56"
            />
            <h1 className="text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">
              <span className="block font-script font-bold italic text-gold-gradient">
                Noelia Orsini
              </span>
              <span className="mt-6 block font-display text-lg text-teal sm:text-2xl">
                Desarrolladora Back-End | QA Automation | Abogada | Consultora Psicológica
              </span>
            </h1>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Human-in-the-Loop · IA responsable
            </p>
            <p className="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Desarrollo agentes de IA, soluciones de compliance y pruebas automatizadas que
              combinan criterio jurídico, arquitectura de software y supervisión humana para
              empresas de Argentina y del mundo.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#proyectos" className="btn-gold">
                Ver proyectos
              </a>
              <a href="#certificaciones" className="btn-gold">
                Certificaciones
              </a>
              <a href="#contacto" className="btn-gold">
                Conectemos
              </a>
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="border-t border-border/60 px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <Titulo kicker="Perfil híbrido">Sobre mí</Titulo>
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  Soy desarrolladora Back-End y profesional en <strong className="text-foreground">Automatización QA</strong>, con formación en <strong className="text-foreground">JavaScript, Python, Java y C#</strong>,
                  con experiencia en aplicaciones educativas, análisis de datos, pruebas automatizadas y automatizaciones
                  con <strong className="text-foreground">n8n y Make</strong> y Python. Diseño APIs REST,
                  lógica de negocio y modelos de datos sobre MySQL, y trabajo con arquitecturas RAG y
                  orquestación de agentes con LangChain y LangGraph.
                </p>
                <p>
                  Además, como profesional en <strong className="text-foreground">Automatización QA</strong>,
                  desarrollo pruebas web con <strong className="text-foreground">Selenium WebDriver y Pytest</strong>
                  {" "}y pruebas de API con <strong className="text-foreground">Pytest y Requests</strong>.
                  Integro su ejecución con <strong className="text-foreground">GitHub Actions</strong>
                  {" "}en cada pull request para validar los flujos críticos y detectar regresiones.
                </p>
                <p>
                  Durante más de 20 años construí una sólida{" "}
                  <strong className="text-foreground">trayectoria como abogada</strong>{" "}
                  (UBA, especialización en Derecho Empresarial), asesorando a empresas y particulares
                  en análisis jurídico, gestión de riesgos, privacidad y protección de datos. Mi
                  formación como <strong className="text-foreground">Consultora Psicológica (Counselor)</strong>{" "}
                  suma escucha activa, comunicación asertiva y comprensión real de los procesos
                  humanos que atraviesa toda transformación digital.
                </p>
                <p>
                  Esa combinación define mi forma de construir software: sistemas donde la IA acelera
                  el trabajo pero la decisión final queda bajo{" "}
                  <strong className="text-teal">supervisión profesional (Human-in-the-Loop)</strong>.
                  Automatizo lo repetitivo, documento las fuentes, mitigo sesgos y dejo siempre un
                  punto de validación humana antes de que una salida se convierta en una decisión.
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    { k: "+20", v: "años de ejercicio profesional como abogada" },
                    { k: "4", v: "lenguajes: Java, Python, C# y JavaScript" },
                    { k: "80%", v: "de reducción del análisis legal preliminar con IA supervisada" },
                    { k: "30+", v: "proyectos publicados en GitHub" },
                  ].map((i) => (
                  <li key={i.k} className="card-elegant p-6">
                    <p className="font-display text-3xl font-bold text-gradient">{i.k}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{i.v}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="proyectos" className="border-t border-border/60 px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <Titulo kicker="Portafolio">Proyectos destacados</Titulo>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {proyectos.map((p) => (
                <article key={p.titulo} className="card-elegant flex flex-col p-6">
                  <h3 className="font-display text-lg font-semibold leading-snug">{p.titulo}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.techs.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-xs text-teal"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold">
                        El problema
                      </p>
                      <p>{p.problema}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold">
                        La solución
                      </p>
                      <p>{p.solucion}</p>
                    </div>
                  </div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-teal hover:text-teal"
                  >
                    {p.titulo === "Aplicaciones Interactivas (JavaScript / HTML / CSS)"
                      ? "Ver repositorios"
                      : "Ver repositorio"}{" "}
                    <ArrowUpRight className="size-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="habilidades" className="border-t border-border/60 px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <Titulo kicker="Capacidades">Habilidades</Titulo>
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="mb-5 font-display text-xl font-semibold text-gold">Hard Skills</h3>
                <ul className="flex flex-wrap gap-2.5">
                  {hardSkills.map((s) => (
                    <li
                      key={s}
                      className="rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-5 font-display text-xl font-semibold text-teal">Soft Skills</h3>
                <ul className="flex flex-wrap gap-2.5">
                  {softSkills.map((s) => (
                    <li
                      key={s}
                      className="rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-teal hover:text-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 card-elegant p-6 text-sm leading-relaxed text-muted-foreground">
                  Idiomas: <span className="text-foreground">Inglés intermedio</span>,{" "}
                  <span className="text-foreground">Italiano intermedio (B1)</span> y{" "}
                  <span className="text-foreground">Portugués básico</span>.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="certificaciones" className="border-t border-border/60 px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <Titulo kicker="Formación continua">Certificaciones</Titulo>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {certificaciones.map((c) => (
                <article key={c.titulo} className="card-elegant p-6">
                  <p className="text-xs uppercase tracking-widest text-teal">{c.entidad}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold">{c.titulo}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.detalle}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="border-t border-border/60 px-5 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Conectemos <span className="text-gradient">profesionalmente</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Si tu empresa necesita soluciones con IA, automatización de procesos, compliance o
              testing QA con supervisión humana, conversemos sobre tu proyecto.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Linkedin className="size-4" /> LinkedIn
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Github className="size-4" /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Noelia Orsini — Portafolio profesional</p>
          <p>Desarrolladora Back-End | Automatización QA | Abogada | Consultora Psicológica</p>
        </div>
      </footer>
    </div>
  );
}
