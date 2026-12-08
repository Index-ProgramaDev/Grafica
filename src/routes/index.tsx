import { createFileRoute } from "@tanstack/react-router";
import {
  CreditCard,
  Flag,
  Sticker,
  Signpost,
  Shirt,
  Printer,
  MessageCircle,
  MapPin,
  Clock,
} from "lucide-react";

const LOGO_URL = "/logo-grafica-avenida.png";
const WHATSAPP_NUMBER = "5581998642371"; // Número demonstrativo; substitua pelo contato real.
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Vim pelo site da Gráfica Avenida e gostaria de um orçamento.",
)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gráfica Avenida — Impressão e Comunicação Visual" },
      {
        name: "description",
        content:
          "Gráfica Avenida: cartões de visita, banners, adesivos, placas, wind banners e muito mais. Peça seu orçamento direto pelo WhatsApp.",
      },
      { property: "og:title", content: "Gráfica Avenida — Impressão e Comunicação Visual" },
      {
        property: "og:description",
        content:
          "Cartões, banners, adesivos, placas e comunicação visual completa. Orçamento rápido pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const servicos = [
  {
    icon: CreditCard,
    titulo: "Cartões de Visita",
    descricao:
      "Couché, verniz, laminação e cortes especiais para causar a melhor primeira impressão.",
  },
  {
    icon: Flag,
    titulo: "Banners & Wind Banners",
    descricao:
      "Lonas resistentes e wind banners com estrutura completa para destacar seu negócio na rua.",
  },
  {
    icon: Sticker,
    titulo: "Adesivos & Rótulos",
    descricao:
      "Adesivos recortados, em metro ou personalizados para vitrines, veículos e embalagens.",
  },
  {
    icon: Signpost,
    titulo: "Placas & Sinalização",
    descricao: "Placas em ACM, PS e PVC para obras, empresas e sinalização de segurança.",
  },
  {
    icon: Shirt,
    titulo: "Estampas & Uniformes",
    descricao: "Personalização de camisetas e uniformes para equipes, eventos e promoções.",
  },
  {
    icon: Printer,
    titulo: "Impressos em Geral",
    descricao: "Flyers, panfletos, cardápios, folders, receituários e materiais corporativos.",
  },
];

const trabalhos = [
  {
    imagem:
      "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&w=1200&q=80",
    fonte: "https://unsplash.com/photos/printing-machine-Tzm3Oyu_6sk",
    credito: "Bank Phrom / Unsplash",
    titulo: "Impressão gráfica",
    descricao: "Equipamento de impressão em operação.",
  },
  {
    imagem:
      "https://images.unsplash.com/photo-1623305464543-b224da93e482?auto=format&fit=crop&w=1200&q=80",
    fonte:
      "https://unsplash.com/photos/a-stack-of-white-cards-sitting-on-top-of-each-other-opXRu1FY-1s",
    credito: "Mediamodifier / Unsplash",
    titulo: "Cartões e impressos",
    descricao: "Cartões de visita e materiais impressos.",
  },
  {
    imagem:
      "https://images.unsplash.com/photo-1669292618143-8e0337388811?auto=format&fit=crop&w=1200&q=80",
    fonte: "https://unsplash.com/photos/a-box-with-a-label-on-it-E_dvFxEX9XU",
    credito: "Sticker it / Unsplash",
    titulo: "Etiquetas e adesivos",
    descricao: "Etiqueta adesiva aplicada em embalagem.",
  },
];

function WhatsAppButton({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-display text-base font-bold text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 ${className}`}
    >
      <MessageCircle className="size-5" />
      {children}
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Logo Gráfica Avenida" className="size-10 rounded-full" />
            <span className="font-display text-lg font-extrabold tracking-tight">
              Gráfica <span className="text-primary">Avenida</span>
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#servicos" className="transition-colors hover:text-foreground">
              Serviços
            </a>
            <a href="#trabalhos" className="transition-colors hover:text-foreground">
              Trabalhos
            </a>
            <a href="#contato" className="transition-colors hover:text-foreground">
              Contato
            </a>
          </nav>
          <WhatsAppButton className="!px-4 !py-2 text-sm">Orçamento</WhatsAppButton>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--color-brand-orange)_0%,transparent_55%)] opacity-15" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,var(--color-brand-blue)_0%,transparent_55%)] opacity-15" />
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center md:py-28">
          <img
            src={LOGO_URL}
            alt="Gráfica Avenida"
            className="mb-8 size-28 rounded-full shadow-xl md:size-36"
          />
          <h1 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Sua ideia impressa com <span className="text-primary">qualidade</span> e{" "}
            <span className="text-accent">rapidez</span>
          </h1>
          <p className="mt-5 max-w-xl text-balance text-lg text-muted-foreground">
            Cartões, banners, adesivos, placas e comunicação visual completa para o seu negócio se
            destacar.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton>Pedir orçamento no WhatsApp</WhatsAppButton>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-full border px-6 py-3 font-display text-base font-bold transition-colors hover:bg-secondary"
            >
              Ver serviços
            </a>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="border-t bg-card py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Nossos <span className="text-primary">serviços</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Do cartão de visita à fachada completa: produzimos tudo com acabamento profissional.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicos.map((s) => (
              <div
                key={s.titulo}
                className="group rounded-2xl border bg-background p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="size-6" />
                </div>
                <h3 className="font-display text-lg font-bold">{s.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trabalhos */}
      <section id="trabalhos" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Impressão <span className="text-accent">em destaque</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Fotos ilustrativas de impressão, cartões e adesivos. Clique em uma imagem para ver a
            fonte original.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {trabalhos.map((t) => (
              <figure
                key={t.titulo}
                className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <a
                    href={t.fonte}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver foto original: ${t.titulo}`}
                  >
                    <img
                      src={t.imagem}
                      alt={t.titulo}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </a>
                </div>
                <figcaption className="p-5">
                  <h3 className="font-display text-lg font-bold">{t.titulo}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.descricao}</p>
                  <a
                    href={t.fonte}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-xs text-primary underline underline-offset-4"
                  >
                    Foto: {t.credito}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contato */}
      <section id="contato" className="border-t bg-accent py-16 text-accent-foreground md:py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
          <h2 className="text-balance font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Pronto para tirar seu projeto do papel?
          </h2>
          <p className="mt-4 max-w-lg text-balance text-accent-foreground/80">
            Chame a gente no WhatsApp, conte o que você precisa e receba seu orçamento rapidinho.
          </p>
          <WhatsAppButton className="mt-8">Falar com a Gráfica Avenida</WhatsAppButton>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-accent-foreground/80">
            <span className="inline-flex items-center gap-2">
              <Clock className="size-4" /> Atendimento rápido
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" /> Entrega na região
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-center">
          <img src={LOGO_URL} alt="Gráfica Avenida" className="size-10 rounded-full" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Gráfica Avenida — Impressão e Comunicação Visual
          </p>
        </div>
      </footer>

      {/* Botão flutuante WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir orçamento pelo WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl transition-transform hover:scale-110"
      >
        <MessageCircle className="size-7" />
      </a>
    </div>
  );
}
