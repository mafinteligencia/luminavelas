import { useEffect } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CreditCard,
  MapPin,
  Megaphone,
  MessageCircle,
  QrCode,
  Sparkles,
  Tag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import logo from "@/assets/dalpizzol/logo-oficial.webp";
import heroCake from "@/assets/dalpizzol/bolo-camadas.webp";

type Offer = {
  number: string;
  label: string;
  title: string;
  description: string;
  price: string;
  note: string;
  icon: LucideIcon;
  span?: string;
  visual?: "door" | "counter" | "card";
};

const marqueeStyles = [
  "@keyframes dalpizzol-proposal-marquee {",
  "  from { transform: translate3d(0, 0, 0); }",
  "  to { transform: translate3d(-50%, 0, 0); }",
  "}",
  ".dalpizzol-proposal-marquee { animation: dalpizzol-proposal-marquee 64s linear infinite; will-change: transform; }",
  "@media (prefers-reduced-motion: reduce) {",
  "  .dalpizzol-proposal-marquee { animation: none; }",
  "  .dalpizzol-proposal-track { overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }",
  "  .dalpizzol-proposal-marquee > figure:nth-child(n + 10) { display: none; }",
  "}",
].join("\n");

const whatsappHref =
  "https://wa.me/5548991338766?text=" +
  encodeURIComponent("Olá! Quero alinhar a proposta de Natal 2026 da Doceria Dalpizzol.");

const offers: Offer[] = [
  {
    number: "01",
    label: "Ponto de venda",
    title: "Adesivo de porta",
    description:
      "Peça em formato A4 com QR Code para levar quem passa pela loja direto ao catálogo online.",
    price: "R$ 147",
    note: "21 × 29,7 cm · valor da referência enviada",
    icon: QrCode,
    visual: "door",
  },
  {
    number: "02",
    label: "Ponto de venda",
    title: "Adesivo de balcão",
    description:
      "Uma segunda chamada para conhecer o catálogo, pensada para o balcão da doceria.",
    price: "A confirmar",
    note: "Medida, material e acabamento a definir",
    icon: Tag,
    visual: "counter",
  },
  {
    number: "03",
    label: "Material impresso",
    title: "Cartões de visita",
    description:
      "Cartão com a identidade oficial, contatos da doceria e caminho rápido para o site.",
    price: "R$ 129",
    note: "100 unidades · 9 × 5 cm · valor da referência enviada",
    icon: CreditCard,
    visual: "card",
  },
  {
    number: "04",
    label: "Campanha digital",
    title: "Natal em 9 artes",
    description:
      "Nove peças criativas para apresentar os doces da temporada e conduzir o público ao catálogo.",
    price: "Estimativa: R$ 261",
    note: "Cálculo-base de R$ 29 por arte da referência anterior; confirmar valor e formatos",
    icon: Sparkles,
    span: "xl:col-span-3",
  },
  {
    number: "05",
    label: "Mídia paga",
    title: "Gestão de anúncios",
    description:
      "Planejamento, configuração, acompanhamento e otimização da campanha de Natal.",
    price: "Honorários a definir",
    note: "Verba de anúncios separada; a referência anterior sugeria R$ 250 por semana",
    icon: Megaphone,
    span: "xl:col-span-3",
  },
];

const artworks = Array.from({ length: 9 }, (_, index) => ({
  number: String(index + 1).padStart(2, "0"),
  src: "/proposta2026/campanha/" + String(index + 1).padStart(2, "0") + ".jpg",
}));

const OfferCard = ({ item }: { item: Offer }) => {
  const Icon = item.icon;
  const visualSrc = item.visual
    ? `/proposta2026/materiais/${
        item.visual === "door"
          ? "adesivo-porta"
          : item.visual === "counter"
            ? "adesivo-balcao"
            : "cartao-visita"
      }.jpg`
    : undefined;

  return (
    <article
      className={
        "group relative flex min-h-[250px] flex-col overflow-hidden rounded-[26px] border border-[#d4bc85]/55 bg-[#fffaf0] p-6 text-[#263328] shadow-[0_14px_38px_rgba(27,38,28,.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_46px_rgba(27,38,28,.14)] sm:p-7 " +
        (item.span ?? "")
      }
    >
      {item.visual && visualSrc && (
        <figure className="relative -mx-6 -mt-6 mb-5 overflow-hidden rounded-t-[25px] bg-[#17241a] sm:-mx-7 sm:-mt-7">
          <img
            src={visualSrc}
            alt={
              item.visual === "door"
                ? "Simulação do adesivo A4 aplicado na porta de uma doceria"
                : item.visual === "counter"
                  ? "Simulação do adesivo horizontal aplicado no balcão da doceria"
                  : "Simulação do cartão de visita sobre a bancada da doceria"
            }
            className="block aspect-[4/5] w-full object-cover"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
          />

          {item.visual === "door" && (
            <div
              aria-hidden="true"
              className="absolute flex flex-col items-center justify-center text-center text-[#314333]"
              style={{ left: "30.5%", top: "22.5%", width: "39%", height: "48%" }}
            >
              <img src={logo} alt="" className="h-[31%] w-[42%] object-contain mix-blend-multiply" />
              <p className="mt-[2%] font-serif text-[clamp(9px,2.2vw,16px)] leading-none">Conheça nosso site</p>
              <img src="/proposta2026/materiais/qr-site.png" alt="" className="mt-[3%] h-[27%] w-[27%] border border-[#b89448] bg-white p-[2px]" />
              <p className="mt-[2%] text-[clamp(5px,1.2vw,9px)] tracking-[.03em]">doceriadalpizzol.com.br</p>
            </div>
          )}

          {item.visual === "counter" && (
            <div
              aria-hidden="true"
              className="absolute flex items-center justify-center gap-[3%] text-[#314333]"
              style={{ left: "16%", top: "48.5%", width: "68%", height: "18.5%" }}
            >
              <img src={logo} alt="" className="h-[72%] w-[15%] object-contain mix-blend-multiply" />
              <div className="min-w-0 flex-1 text-center">
                <p className="font-serif text-[clamp(8px,1.8vw,13px)] leading-none">Feito com amor</p>
                <p className="mt-[4%] text-[clamp(5px,1vw,8px)] tracking-[.04em]">doceriadalpizzol.com.br</p>
              </div>
              <img src="/proposta2026/materiais/qr-site.png" alt="" className="h-[46%] w-[13%] border border-[#b89448] bg-white p-[2px]" />
            </div>
          )}

          {item.visual === "card" && (
            <div
              aria-hidden="true"
              className="absolute flex items-center gap-[4%] text-[#314333]"
              style={{ left: "24%", top: "44%", width: "57%", height: "19%", transform: "rotate(-9deg)" }}
            >
              <img src={logo} alt="" className="h-[85%] w-[25%] object-contain mix-blend-multiply" />
              <div className="min-w-0 flex-1 leading-tight">
                <p className="text-[clamp(5px,1.15vw,8px)] font-semibold uppercase tracking-[.13em]">Doceria</p>
                <p className="font-serif text-[clamp(9px,2vw,15px)] italic leading-none text-[#b75e34]">Dalpizzol</p>
                <p className="mt-[5%] text-[clamp(5px,1vw,8px)]">48 99133-8766</p>
                <p className="text-[clamp(4px,.9vw,7px)]">doceriadalpizzol.com.br</p>
              </div>
              <img src="/proposta2026/materiais/qr-site.png" alt="" className="h-[44%] w-[18%] border border-[#b89448] bg-white p-[1px]" />
            </div>
          )}

          <figcaption className="absolute bottom-3 left-3 rounded-full border border-white/40 bg-[#142018]/80 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[.14em] text-[#fff1d1] backdrop-blur-sm">
            Simulação visual
          </figcaption>
        </figure>
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#96733c]">
            {item.number} <span className="px-1 text-[#c59c54]">/</span> {item.label}
          </p>
          <h3 className="mt-3 font-serif text-[26px] leading-[1.04] text-[#253126] sm:text-[29px]">
            {item.title}
          </h3>
        </div>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#cba75e]/50 bg-[#f7eddb] text-[#815a2e]">
          <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-4 max-w-[46ch] text-[13px] leading-[1.7] text-[#596257] sm:text-[14px]">
        {item.description}
      </p>
      <div className="mt-auto border-t border-[#d8cba9]/70 pt-5">
        <p className="font-serif text-[25px] leading-none text-[#721e25]">{item.price}</p>
        <p className="mt-2 text-[11px] leading-relaxed text-[#756f60]">{item.note}</p>
      </div>
    </article>
  );
};

const Proposta = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Proposta de Natal 2026 · Doceria Dalpizzol";

    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);

    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#142018] text-[#f8efd9]">
      <style>{marqueeStyles}</style>

      <header className="sticky top-0 z-40 border-b border-[#d4b36e]/20 bg-[#142018]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
          <a href="#topo" className="flex min-w-0 items-center gap-3" aria-label="Doceria Dalpizzol, início da proposta">
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-[#d2ad63]/55 bg-[#fff5df] p-1">
              <img src={logo} alt="Logotipo Doceria Dalpizzol" className="h-full w-full object-contain" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[10px] font-semibold tracking-[.19em] text-[#f6e9c9] sm:text-[11px]">
                DOCERIA DALPIZZOL
              </span>
              <span className="mt-0.5 block text-[9px] uppercase tracking-[.24em] text-[#d0b779]">
                Proposta · Natal 2026
              </span>
            </span>
          </a>

          <nav aria-label="Navegação da proposta" className="hidden items-center gap-7 lg:flex">
            <a href="#materiais" className="text-[11px] uppercase tracking-[.14em] text-[#e2d7bd]/75 transition hover:text-white">Materiais</a>
            <a href="#campanha" className="text-[11px] uppercase tracking-[.14em] text-[#e2d7bd]/75 transition hover:text-white">Campanha</a>
            <a href="#anuncios" className="text-[11px] uppercase tracking-[.14em] text-[#e2d7bd]/75 transition hover:text-white">Anúncios</a>
          </nav>

          <a href="#materiais" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#d7b96e]/55 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[.12em] text-[#f7edd5] transition hover:bg-[#d7b96e] hover:text-[#172118] sm:px-5">
            Ver proposta <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section
        id="topo"
        className="relative isolate overflow-hidden border-b border-[#d4b36e]/15"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 76% 18%, rgba(198,157,75,.17), transparent 36%), radial-gradient(ellipse at 8% 78%, rgba(112,30,37,.24), transparent 36%), linear-gradient(135deg,#111b14 0%,#1a291e 55%,#111a13 100%)",
        }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.12]">
          <div className="absolute -left-32 top-20 h-72 w-72 rounded-full border border-[#d7b96e]" />
          <div className="absolute -left-24 top-28 h-56 w-56 rounded-full border border-[#d7b96e]" />
          <div className="absolute -right-20 bottom-8 h-80 w-80 rounded-full border border-[#d7b96e]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[1.03fr_.97fr] md:gap-10 md:py-20 lg:px-12 lg:py-24">
          <div className="max-w-[620px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#d5b66e]/40 bg-white/[.04] px-4 py-2 text-[9px] font-semibold uppercase tracking-[.25em] text-[#e2c985] sm:text-[10px]">
              <Sparkles size={13} aria-hidden="true" />
              Barra da Lagoa <span className="text-[#bd8e3e]">·</span> Florianópolis
            </p>
            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[.32em] text-[#d9bb70]">
              Doceria Dalpizzol · Natal 2026
            </p>
            <h1 className="mt-4 max-w-[12ch] font-serif text-[48px] leading-[.96] tracking-[-.035em] text-[#fff3d9] sm:text-[64px] lg:text-[76px]">
              Da porta
              <br />
              <span className="italic text-[#e5c977]">ao digital.</span>
            </h1>
            <p className="mt-6 max-w-[48ch] text-[14px] leading-[1.8] text-[#e8ddc6]/75 sm:text-[16px]">
              Uma proposta de Natal para conectar a experiência na loja à campanha online: materiais impressos, nove artes sazonais e gestão de anúncios.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#materiais" className="inline-flex items-center gap-2 rounded-full bg-[#8f2027] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[.13em] text-[#fff1d1] shadow-[0_12px_35px_rgba(85,13,21,.35)] transition hover:bg-[#a42b32]">
                Conhecer a proposta <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#dac07d]/45 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[.1em] text-[#f3e7cb] transition hover:bg-white/[.08]">
                <MessageCircle size={15} aria-hidden="true" /> Conversar
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#d4b36e]/20 pt-5 text-[10px] uppercase tracking-[.16em] text-[#d7c9ab]/70">
              <span className="inline-flex items-center gap-2"><Check size={13} className="text-[#d9bb70]" /> 5 frentes</span>
              <span className="inline-flex items-center gap-2"><Check size={13} className="text-[#d9bb70]" /> 9 artes de Natal</span>
              <span className="inline-flex items-center gap-2"><Check size={13} className="text-[#d9bb70]" /> QR Code para o site</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[510px]">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[36px] border border-[#d5b66e]/20" />
            <div className="relative overflow-hidden rounded-[30px] border border-[#d8bd7a]/55 bg-[#0d150f] p-2 shadow-[0_30px_100px_rgba(0,0,0,.42)]">
              <img
                src={heroCake}
                alt="Bolo artesanal em camadas da Doceria Dalpizzol"
                className="block h-auto max-h-[620px] w-full rounded-[23px] object-contain"
                fetchPriority="high"
              />
              <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
                <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#e1c579]">Uma temporada de encontros</p>
                <p className="font-serif text-[20px] text-[#fff2d7] sm:text-[23px]">Natal Dalpizzol</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-[#d7b96e]/35 bg-[#1b291e] px-5 py-3 shadow-xl sm:block">
              <p className="text-[9px] uppercase tracking-[.2em] text-[#dbc27d]">Feito com carinho</p>
              <p className="mt-1 font-serif text-[15px] text-[#fff0d1]">Da loja ao feed</p>
            </div>
          </div>
        </div>
      </section>

      <section id="materiais" className="scroll-mt-20 bg-[#f4ecd9] py-16 text-[#263328] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-9 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.26em] text-[#8b6637]">A proposta · 2026</p>
              <h2 className="mt-3 max-w-[17ch] font-serif text-[37px] leading-[1.02] tracking-[-.025em] text-[#243126] sm:text-[48px]">
                Cinco frentes, uma mesma presença.
              </h2>
            </div>
            <p className="max-w-[40ch] text-[13px] leading-[1.7] text-[#5a6258] sm:text-[14px]">
              Do primeiro contato na porta da loja até a divulgação dos doces de Natal nas redes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6 xl:gap-5">
            {offers.map((item, index) => (
              <div
                key={item.number}
                className={
                  (index === 4 ? "sm:col-span-2 " : "") +
                  (item.span ?? "xl:col-span-2")
                }
              >
                <OfferCard item={item} />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-[24px] border border-[#c9a966]/50 bg-[#e9dfc8] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#263328] text-[#efd184]">
                <MapPin size={17} aria-hidden="true" />
              </span>
              <p className="max-w-[65ch] text-[12px] leading-[1.65] text-[#4c564a]">
                Os valores de porta e cartões seguem a referência enviada. O total final depende da definição do adesivo de balcão, do pack de nove artes e dos honorários de gestão.
              </p>
            </div>
            <a href="#investimento" className="inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[.12em] text-[#6e2027] hover:text-[#a03636]">
              Ver condições <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="campanha" className="overflow-hidden border-y border-[#d5b66e]/20 bg-[#18241b] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto mb-9 flex max-w-7xl flex-col gap-4 px-5 sm:mb-11 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.26em] text-[#d9bb70]">09 artes · Natal 2026</p>
            <h2 className="mt-3 max-w-[16ch] font-serif text-[37px] leading-[1.02] tracking-[-.025em] text-[#fff0d3] sm:text-[48px]">
              Uma campanha para abrir o apetite.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[13px] leading-[1.7] text-[#ded3ba]/75 sm:text-[14px]">
            Nove posts em movimento contínuo, com a peça inteira visível e sem setas ou controladores.
          </p>
        </div>

        <div className="dalpizzol-proposal-track overflow-hidden" role="region" aria-roledescription="carrossel" aria-label="Nove posts da campanha de Natal">
          <div className="dalpizzol-proposal-marquee flex w-max gap-4 pl-4 sm:gap-5 sm:pl-5" aria-live="off">
            {[...artworks, ...artworks].map((art, index) => {
              const duplicate = index >= artworks.length;
              return (
                <figure
                  key={(duplicate ? "loop-" : "post-") + art.number}
                  aria-hidden={duplicate}
                  className="w-[232px] shrink-0 snap-start sm:w-[270px] lg:w-[292px]"
                >
                  <div className="overflow-hidden rounded-[22px] border border-[#d1b46f]/50 bg-[#0d150f] p-1.5 shadow-[0_20px_55px_rgba(0,0,0,.3)]">
                    <img
                      src={art.src}
                      alt={duplicate ? "" : "Arte natalina " + art.number + " da Doceria Dalpizzol"}
                      className="block aspect-[4/5] w-full rounded-[16px] object-contain"
                      width="1122"
                      height="1402"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  {!duplicate && (
                    <figcaption className="mt-3 flex items-center gap-2 px-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#e4d3a8]/70">
                      <span className="h-px w-5 bg-[#d1ae63]" /> Post {art.number}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </div>

        <p className="mx-auto mt-7 max-w-7xl px-5 text-[10px] uppercase tracking-[.15em] text-[#e4d3a8]/50 sm:px-8 lg:px-12">
          Nove peças · direção visual natalina · movimento sem setas ou controladores
        </p>
      </section>

      <section id="anuncios" className="scroll-mt-20 bg-[#f4ecd9] py-16 text-[#263328] sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1.1fr_.9fr] md:items-center lg:gap-16 lg:px-12">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.25em] text-[#8b6637]">
              <Megaphone size={14} aria-hidden="true" /> 05 · Mídia paga
            </p>
            <h2 className="mt-4 max-w-[16ch] font-serif text-[40px] leading-[1.02] tracking-[-.025em] text-[#243126] sm:text-[52px]">
              A campanha não termina na publicação.
            </h2>
            <p className="mt-5 max-w-[55ch] text-[14px] leading-[1.8] text-[#596257]">
              A gestão acompanha os anúncios de Natal para manter a comunicação ativa e ajustar a veiculação durante o período combinado.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Planejamento da veiculação", "Configuração dos anúncios", "Acompanhamento da campanha", "Otimizações durante o período"].map((line) => (
                <p key={line} className="flex items-center gap-2 text-[12px] text-[#4c584b]">
                  <Check size={15} className="shrink-0 text-[#79805b]" aria-hidden="true" /> {line}
                </p>
              ))}
            </div>
          </div>

          <aside className="rounded-[28px] border border-[#c7a45b]/45 bg-[#e9dfc8] p-6 shadow-[0_18px_45px_rgba(44,52,40,.09)] sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[.23em] text-[#8b6637]">Investimento de mídia</p>
            <p className="mt-3 font-serif text-[38px] leading-none text-[#263328] sm:text-[44px]">R$ 250<span className="ml-2 text-[18px] text-[#69715d]">/ semana</span></p>
            <p className="mt-4 text-[12px] leading-[1.7] text-[#5f6659]">
              Valor sugerido na referência enviada para pagamento direto às plataformas, separado dos honorários de gestão. Confirmar verba e duração.
            </p>
            <div className="my-6 h-px bg-[#c7a45b]/45" />
            <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#8b6637]">Honorários de gestão</p>
            <p className="mt-2 font-serif text-[25px] text-[#742129]">A definir</p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#69715d]">Definimos o valor junto com o período e o escopo da campanha.</p>
          </aside>
        </div>
      </section>

      <section id="investimento" className="border-t border-[#d5b66e]/25 bg-[#142018] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#d9bb70]">Próximo passo</p>
            <h2 className="mt-3 max-w-[19ch] font-serif text-[36px] leading-[1.04] text-[#fff0d3] sm:text-[46px]">
              Fechar os detalhes e o investimento final.
            </h2>
            <p className="mt-4 max-w-[65ch] text-[13px] leading-[1.75] text-[#ded3ba]/75">
              Falta confirmar o adesivo de balcão, o valor do pack com nove artes e os honorários e período da gestão. A verba de mídia permanece separada do serviço.
            </p>
          </div>
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#8f2027] px-7 py-4 text-[11px] font-semibold uppercase tracking-[.12em] text-[#fff1d1] shadow-[0_14px_38px_rgba(85,13,21,.35)] transition hover:bg-[#a42b32]">
            <MessageCircle size={17} aria-hidden="true" /> Alinhar pelo WhatsApp
          </a>
        </div>
      </section>

      <footer className="border-t border-[#d4b36e]/15 bg-[#101812] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" className="h-8 w-8 rounded-full bg-[#fff5df] object-contain p-0.5" />
            <span className="font-serif text-[15px] text-[#f2e5c7]">Doceria Dalpizzol</span>
          </div>
          <p className="text-[9px] uppercase tracking-[.19em] text-[#d9cba9]/55">Barra da Lagoa · Florianópolis · Natal 2026</p>
          <a href="https://doceriadalpizzol.com.br" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#e5ca82] hover:text-white">
            Visitar o site <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
};

export default Proposta;
