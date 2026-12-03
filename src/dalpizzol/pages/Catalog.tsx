import { lazy, Suspense, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Icon, IconClose, IconHeart, IconSearch } from "../icons";
import { GoldRule } from "../ornaments";
import { CATEGORIES, PRODUCTS, productById, type Product } from "../data";
import { Chip, SectionTitle } from "../ui";
import { ProductCard } from "../ProductCard";
import { Img } from "../Img";
import { FooterBand } from "./Home";
import { useFavorites } from "../favorites";
import { FloralPattern } from "../Pattern";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useCart } from "../cart";

const ProductSheet = lazy(() =>
  import("../ProductSheet").then(({ ProductSheet }) => ({ default: ProductSheet })),
);

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

type MenuFlavor = { id?: string; name: string; description?: string; price?: string };
type MenuSection = { title: string; flavors: MenuFlavor[] };
type MenuPrice = { size: string; value: string };
type MenuGroup = {
  title: string;
  subtitle?: string;
  flavors?: MenuFlavor[];
  prices?: MenuPrice[];
  unitLabel?: string;
  unitPrice?: string;
  sections?: MenuSection[];
};

const MENU_GROUPS: MenuGroup[] = [
  {
    title: "Bolos tradicionais",
    flavors: [
      { name: "Brigadeiro gourmet preto", description: "Massa à escolha com brigadeiro de chocolate." },
      { name: "Dois Amores", description: "Massa à escolha com brigadeiro branco e brigadeiro gourmet." },
      { name: "4 Leites", description: "Massa à escolha com brigadeiro de quatro leites." },
    ],
    prices: [
      { size: "10 fatias", value: "128,00" },
      { size: "20 fatias", value: "190,00" },
      { size: "24 fatias", value: "208,00" },
      { size: "30 fatias", value: "245,00" },
      { size: "45 fatias", value: "370,00" },
      { size: "40 fatias Q", value: "298,00" },
      { size: "70 fatias Q", value: "420,00" },
    ],
  },
  {
    title: "Bolos refinados",
    flavors: [
      { name: "Torta Mineira", description: "Nata com abacaxi e brigadeiro de coco." },
      { name: "Prestígio", description: "Brigadeiro de coco com ganache de chocolate." },
      { name: "Arraiá", description: "Mousse de paçoca com mousse de chocolate." },
      { name: "Chocotorta", description: "Brigadeiro de chocolate e doce de leite." },
      { name: "Maracujá", description: "Maracujá e chocolate meio amargo." },
      { name: "Três Amores", description: "Doce de leite, brigadeiro branco e brigadeiro de chocolate." },
      { name: "Cocada com Doce de Leite", description: "Cocada com doce de leite." },
      { name: "Pêssego com Coco", description: "Brigadeiro de quatro leites com pêssego em calda e brigadeiro de coco." },
    ],
    prices: [
      { size: "10 fatias", value: "135,00" },
      { size: "20 fatias", value: "215,00" },
      { size: "24 fatias", value: "248,00" },
      { size: "30 fatias", value: "298,00" },
      { size: "45 fatias", value: "398,00" },
      { size: "40 fatias Q", value: "325,00" },
      { size: "70 fatias Q", value: "445,00" },
    ],
  },
  {
    title: "Bolos especiais",
    flavors: [
      { name: "Marta Rocha", description: "Creme belga com nozes crocantes, nata com suspiro e doce de leite com ameixa." },
      { name: "Gaya", description: "Strogonoff de nozes, brigadeiro gourmet e creme belga com damasco." },
      { name: "Raio de Sol", description: "Brigadeiro gourmet, doce de leite e caramelo salgado com nozes crocantes." },
      { name: "Suculentas", description: "Nata, morango, suspiros e brigadeiro de quatro leites." },
      { name: "Red Velvet", description: "Massa amanteigada e brigadeiro de requeijão." },
      { name: "Quatro Leites com Morango" },
      { name: "Chocolate com Morango" },
      { name: "Matilda" },
      { name: "Ninho com Geleia de Frutas Vermelhas" },
      { name: "Kinder" },
      { name: "Delícia de Uva" },
    ],
    prices: [
      { size: "10 fatias", value: "150,00" },
      { size: "20 fatias", value: "238,00" },
      { size: "24 fatias", value: "272,00" },
      { size: "30 fatias", value: "315,00" },
      { size: "45 fatias", value: "420,00" },
      { size: "40 fatias Q", value: "365,00" },
      { size: "70 fatias Q", value: "480,00" },
    ],
  },
  {
    title: "Bento Cake",
    subtitle: "Bolo de 12 cm com uma camada de recheio.",
    flavors: [
      { name: "Brigadeiro gourmet preto", price: "70,00" },
      { name: "Brigadeiro gourmet branco", price: "70,00" },
      { name: "Ninho com Nutella", price: "85,00" },
      { name: "Leite Ninho", price: "70,00" },
      { name: "4 Leites", price: "70,00" },
    ],
  },
  {
    title: "Brigadeiros tradicionais",
    unitLabel: "Cento · 100 unidades",
    unitPrice: "175,00",
    flavors: [
      { name: "Beijinho" }, { name: "Bicho de Pé" }, { name: "Brigadeiro Branco" },
      { name: "Brigadeiro Preto" }, { name: "Cajuzinho" }, { name: "Casadinho" },
      { name: "Casadinho Moranguinho" }, { name: "Farinha Láctea" },
      { name: "Leite Ninho" }, { name: "Prestígio" },
    ],
  },
  {
    title: "Brigadeiros especiais",
    unitLabel: "Cento · 100 unidades",
    unitPrice: "215,00",
    flavors: [
      { name: "Café" }, { name: "Brigadeiro Crocante" },
      { name: "Caramelo Salgado com Amendoim" }, { name: "Charge" },
      { name: "Chocoball" }, { name: "Churros" }, { name: "Coco Queimado" },
      { name: "Ferrero Rocher" }, { name: "Mini Confeti" },
      { name: "Ninho com Nutella" }, { name: "Olho de Sogra" }, { name: "Paçoca" },
    ],
  },
  {
    title: "Brigadeiros gourmet",
    unitLabel: "Cento · 100 unidades",
    unitPrice: "260,00",
    flavors: [
      { name: "Amêndoas" }, { name: "Banana Passa" }, { name: "Brigadeiro ao Leite" },
      { name: "Brigadeiro Branco" }, { name: "Brigadeiro Meio Amargo" },
      { name: "Caipirinha" }, { name: "Crème Brûlée" }, { name: "Damasco" },
      { name: "Delícia de Uva" }, { name: "Maracujá" }, { name: "Nozes" },
      { name: "Raphaello" }, { name: "Romeu e Julieta" },
    ],
  },
  {
    title: "Natal 2026",
    subtitle: "Sabores que aquecem o coração e tornam o Natal ainda mais doce. Encomendas até 18 de dezembro.",
    sections: [
      { title: "Docinhos", flavors: [
        { id: "natal-caixa-docinhos-gourmet", name: "Caixa Docinhos Gourmet", price: "80,00" },
        { id: "natal-docinhos-especiais", name: "Docinhos Especiais", price: "58,00" },
      ] },
      { title: "Mini Panetone Recheado", flavors: [
        { id: "natal-mini-panetone-ninho", name: "Ninho com geleia de frutas vermelhas", price: "38,00" },
        { id: "natal-mini-panetone-kinder", name: "Kinder", price: "38,00" },
        { id: "natal-mini-panetone-brigadeiro", name: "Brigadeiro", price: "38,00" },
      ] },
      { title: "Bits na Caneca", flavors: [
        { id: "natal-bits-na-caneca", name: "Bits na Caneca", price: "65,00" },
      ] },
      { title: "Pães", flavors: [
        { id: "natal-pao-de-mel", name: "Pão de Mel Natalino", price: "10,00" },
      ] },
      { title: "Caseirinho", flavors: [
        { id: "natal-caseirinho-nozes", name: "Caseirinho de Nozes", price: "48,00" },
      ] },
      { title: "Sobremesas", flavors: [
        { id: "natal-banoffe", name: "Banoffe", price: "145,00" },
        { id: "natal-pave", name: "Pavê", price: "145,00" },
        { id: "natal-bombom-morango", name: "Bombom de Morango", price: "160,00" },
      ] },
      { title: "Torta", flavors: [
        { id: "natal-cheesecake", name: "Cheesecake", price: "180,00" },
      ] },
    ],
  },
];

const FullMenu = () => {
  const { add } = useCart();
  const renderFlavors = (flavors: MenuFlavor[]) => (
    <ul className="space-y-2">
      {flavors.map((flavor) => {
        const product = flavor.id ? productById(flavor.id) : undefined;
        return (
          <li key={flavor.id ?? flavor.name} className="flex items-center justify-between gap-3 border-b border-marrom/10 pb-2 last:border-0">
            {product?.img && (
              <Img
                src={product.img}
                alt={flavor.name}
                loading="lazy"
                wrapperClassName="h-14 w-14 shrink-0 rounded-xl bg-white ring-1 ring-marrom/10"
                className="h-full w-full object-contain p-0.5"
              />
            )}
            <span className="min-w-0 flex-1">
              <span className="text-[13px] font-medium text-ink">{flavor.name}</span>
              {flavor.description && <span className="block text-[11.5px] leading-relaxed text-ink/55">{flavor.description}</span>}
            </span>
            {flavor.id && product ? (
              <span className="shrink-0 text-right">
                <span className="block text-[11px] font-semibold text-marrom-deep">R$ {flavor.price}</span>
                <button
                  type="button"
                  className="mt-1 rounded-full bg-salvia-deep px-3 py-1.5 text-[11px] font-semibold text-creme transition hover:bg-salvia-deep/90"
                  onClick={() => {
                    add(product);
                    toast.success(`${product.name} adicionado ao pedido`);
                  }}
                >
                  Adicionar
                </button>
              </span>
            ) : flavor.price ? (
              <span className="shrink-0 text-[12px] font-semibold text-marrom-deep">R$ {flavor.price}</span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
  return (
  <section className="px-5 py-10">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-6">
        <SectionTitle
          center
          eyebrow="Cardápio completo"
          title="Sabores para cada momento"
          subtitle="Confira as opções e os valores. Para encomendar, fale com a gente pelo WhatsApp."
        />
        <GoldRule className="mx-auto mt-3 text-dourado" width={130} />
      </div>
      <div className="mb-5 rounded-2xl border border-dourado/40 bg-creme-deep/50 px-4 py-3 text-center text-[12px] font-semibold tracking-wide text-marrom-deep">
        ENCOMENDAS DE NATAL ATÉ 18 DE DEZEMBRO
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {MENU_GROUPS.map((group) => (
          <details id={group.title === "Natal 2026" ? "natal-2026-menu" : undefined} key={group.title} className="card-lux rounded-3xl overflow-hidden">
            <summary className="cursor-pointer list-none px-5 py-4 flex items-center gap-3">
              <span className="font-serif text-lg text-ink">{group.title}</span>
              <span aria-hidden="true" className="ml-auto text-xl text-rosa-deep">+</span>
            </summary>
            <div className="px-5 pb-5">
              {group.subtitle && <p className="text-[12px] text-ink/60 mb-3">{group.subtitle}</p>}
              {group.sections ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {group.sections.map((section) => (
                    <div key={section.title}>
                      <h4 className="mb-2 font-serif text-base text-ink">{section.title}</h4>
                      {renderFlavors(section.flavors)}
                    </div>
                  ))}
                </div>
              ) : renderFlavors(group.flavors ?? [])}
              {group.prices && (
                <div className="mt-4">
                  <p className="text-[11px] font-semibold text-marrom-deep mb-2">Tamanhos e valores</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {group.prices.map((price) => (
                      <div key={price.size} className="rounded-xl bg-rosa/10 px-2 py-2.5 text-center">
                        <p className="text-[10.5px] text-ink/60">{price.size}</p>
                        <p className="text-[12px] font-semibold text-ink">R$ {price.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {group.unitPrice && (
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-rosa/10 px-4 py-3">
                  <span className="text-[12px] text-ink/65">{group.unitLabel}</span>
                  <strong className="text-[13px] text-ink">R$ {group.unitPrice}</strong>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
  );
};

// Área sazonal destacada; remover após o encerramento da campanha de Natal 2026.
const ChristmasMenuHighlight = ({ onSelect }: { onSelect: (product: Product) => void }) => {
  const christmas = MENU_GROUPS.find((group) => group.title === "Natal 2026");
  if (!christmas?.sections) return null;

  return (
    <section id="natal-menu-highlight" className="scroll-mt-36 px-5 pt-6" aria-labelledby="natal-menu-title">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-dourado/35 bg-creme-deep/70 p-4 shadow-[0_16px_42px_rgba(69,65,50,0.12)] sm:p-6">
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <FloralPattern color="#8B805B" opacity={0.12} />
        </div>
        <div className="relative">
          <div className="mb-5 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[.24em] text-marrom-deep">Edição especial · Natal 2026</p>
            <h2 id="natal-menu-title" className="mt-1 font-serif text-[25px] leading-tight text-ink sm:text-[32px]">Cardápio de Natal</h2>
            <p className="mx-auto mt-2 max-w-xl text-[12px] leading-relaxed text-ink/65 sm:text-[13px]">
              {christmas.subtitle} Toque em um doce para ver os detalhes e adicionar ao pedido.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {christmas.sections.map((section) => (
              <article key={section.title} className="rounded-2xl border border-dourado/25 bg-[#fffdf7]/90 p-4">
                <h3 className="mb-2 border-b border-dourado/30 pb-2 font-serif text-[18px] text-salvia-deep">{section.title}</h3>
                <ul className="space-y-1">
                  {section.flavors.map((flavor) => {
                    const product = flavor.id ? productById(flavor.id) : undefined;
                    return (
                      <li key={flavor.id ?? flavor.name}>
                        {product ? (
                          <button
                            type="button"
                            onClick={() => onSelect(product)}
                            className="flex min-h-10 w-full items-center justify-between gap-3 rounded-lg px-2 text-left transition hover:bg-creme-deep/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-salvia-deep"
                            aria-label={`Ver ${flavor.name}, R$ ${flavor.price}`}
                          >
                            <span className="text-[12px] leading-snug text-ink sm:text-[13px]">{flavor.name}</span>
                            <span className="shrink-0 text-[11px] font-semibold text-marrom-deep">R$ {flavor.price}</span>
                          </button>
                        ) : (
                          <div className="flex min-h-10 items-center justify-between gap-3 px-2">
                            <span className="text-[12px] leading-snug text-ink sm:text-[13px]">{flavor.name}</span>
                            {flavor.price && <span className="shrink-0 text-[11px] font-semibold text-marrom-deep">R$ {flavor.price}</span>}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 text-center text-[10px] text-ink/50">Encomendas de Natal até 18 de dezembro · Seção sazonal, disponível durante a campanha.</p>
        </div>
      </div>
    </section>
  );
};

const Catalog = () => {
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") ?? "todos";
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Product | null>(null);
  const { ids: favIds } = useFavorites();

  const items = useMemo(() => {
    const nq = normalize(q.trim());
    return PRODUCTS.filter(
      (p) =>
        (cat === "todos" ||
          (cat === "natal"
            ? p.id.startsWith("natal-")
            : cat === "favoritos"
              ? favIds.includes(p.id)
              : p.category === cat)) &&
        (!nq ||
          normalize(`${p.name} ${p.desc} ${p.tags?.join(" ") ?? ""}`).includes(
            nq,
          )),
    );
  }, [cat, q, favIds]);

  const setCat = (id: string) => {
    if (id === "todos") params.delete("cat");
    else params.set("cat", id);
    setParams(params, { replace: true });
  };

  const showChristmasMenu = () => {
    setCat("natal");
    window.setTimeout(() => document.getElementById("natal-menu-highlight")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  return (
    <>
      <section className="relative pattern-creme pt-20 pb-5 px-5 overflow-hidden md:pt-24">
        <div className="absolute inset-0 pointer-events-none">
          <FloralPattern color="#BABDA2" opacity={0.16} />
        </div>
        <div className="relative max-w-5xl mx-auto">
          <div className="text-center">
            <SectionTitle
              center
              eyebrow="Cardápio"
              title="Escolha o seu doce"
              subtitle="Veja os destaques, confira o cardápio completo e monte o seu pedido."
            />
            <GoldRule className="mx-auto mt-3 text-dourado" width={130} />
          </div>
          <label className="mt-4 flex items-center gap-2.5 h-12 rounded-2xl card-lux px-4">
            <IconSearch className="w-[18px] h-[18px] text-marrom" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar bolos, doces…"
              className="flex-1 bg-transparent outline-none text-base text-ink placeholder:text-ink/40 md:text-sm"
              aria-label="Buscar no cardápio"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                aria-label="Limpar busca"
                className="text-ink/40"
              >
                <IconClose className="w-4 h-4" />
              </button>
            )}
          </label>
          <div className="relative mt-6 overflow-hidden rounded-[28px] bg-salvia-deep text-creme shadow-[0_18px_42px_rgba(69,65,50,0.18)]">
            <div className="pointer-events-none absolute inset-0">
              <FloralPattern color="#F2EDDC" opacity={0.12} />
            </div>
            <div className="relative grid gap-5 p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-creme/75">
                  Edição especial · Natal 2026
                </p>
                <h2 className="mt-2 max-w-xl font-serif text-[23px] leading-tight text-creme sm:text-[29px]">
                  Os doces de Natal já estão no cardápio
                </h2>
                <p className="mt-2 max-w-xl text-[12px] leading-relaxed text-creme/80 sm:text-[13px]">
                  Explore os sabores da temporada e escolha seus favoritos. Encomendas até 18 de dezembro.
                </p>
                <button
                  type="button"
                  onClick={showChristmasMenu}
                  className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-creme px-4 py-2 text-[12px] font-semibold text-salvia-deep transition hover:bg-white"
                >
                  Ver doces de Natal <span aria-hidden="true">→</span>
                </button>
              </div>
              <div className="flex items-center gap-2" aria-hidden="true">
                {["natal-bombom-morango", "natal-mini-panetone-ninho", "natal-caixa-docinhos-gourmet"].map((id) => {
                  const product = productById(id);
                  return product?.img ? (
                    <Img
                      key={id}
                      src={product.img}
                      alt=""
                      loading="lazy"
                      wrapperClassName="h-14 w-14 shrink-0 rounded-2xl bg-white/15 ring-1 ring-white/25 sm:h-[72px] sm:w-[72px]"
                      className={`h-full w-full rounded-2xl ${id === "natal-bombom-morango" ? "object-contain bg-creme-deep" : "object-cover"}`}
                    />
                  ) : null;
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 glass-warm border-x-0 border-t-0 rounded-none">
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-2 px-5 py-3 w-max md:max-w-5xl md:mx-auto md:w-auto">
            <Chip active={cat === "todos"} onClick={() => setCat("todos")}>
              Todos
            </Chip>
            <Chip active={cat === "natal"} onClick={() => setCat("natal")}>
              ✦ Natal 2026
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip
                key={c.id}
                active={cat === c.id}
                onClick={() => setCat(c.id)}
                className="inline-flex items-center gap-1.5"
              >
                <Img
                  src={c.photo}
                  alt=""
                  loading="lazy"
                  wrapperClassName="w-5 h-5 rounded-full"
                  className="w-full h-full rounded-full object-cover ring-1 ring-white/70"
                />{" "}
                {c.label}
              </Chip>
            ))}
            <Chip
              active={cat === "favoritos"}
              onClick={() => setCat("favoritos")}
              className="inline-flex items-center gap-1.5"
            >
              <IconHeart className="w-4 h-4" duotone={cat === "favoritos"} />{" "}
              Favoritos
              {favIds.length > 0 && (
                <span className="opacity-70">({favIds.length})</span>
              )}
            </Chip>
          </div>
        </div>
      </div>

      {cat === "natal" && !q.trim() && <ChristmasMenuHighlight onSelect={setOpen} />}

      <section id="catalog-products" className="scroll-mt-36 px-5 pt-5">
        <div className="max-w-5xl mx-auto">
          <p className="text-[11.5px] text-ink/50 mb-3">
            {items.length} {items.length === 1 ? "item" : "itens"}
          </p>
          {items.length === 0 ? (
            <div className="text-center py-16">
              <span className="medallion w-16 h-16 mx-auto text-rosa-deep">
                {cat === "favoritos" ? (
                  <IconHeart duotone className="w-8 h-8" />
                ) : (
                  <IconSearch className="w-8 h-8" />
                )}
              </span>
              <p className="mt-3 font-serif text-lg text-ink">
                {cat === "favoritos"
                  ? "Você ainda não salvou favoritos"
                  : "Nada encontrado por aqui"}
              </p>
              <p className="text-[13px] text-ink/60">
                {cat === "favoritos"
                  ? "Toque no coração de um doce para guardá-lo aqui."
                  : "Tente outra palavra ou fale com a gente no WhatsApp."}
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-3">
              {items.map((p, i) => (
                <div
                  key={p.id}
                  className="w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-2.25rem)/4)]"
                >
                  <ProductCard
                    product={p}
                    onOpen={setOpen}
                    index={i}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {cat === "todos" && !q.trim() && <FullMenu />}
      <FooterBand />
      {open && (
        <Suspense fallback={null}>
          <ProductSheet product={open} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </>
  );
};

export default Catalog;
