import React, { useMemo, useState } from 'react';
import {
  Award,
  Code2,
  Coffee,
  Eye,
  Leaf,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Utensils,
  X,
} from 'lucide-react';
import {
  BurgerAndFriesIllustration,
  GoldWaveDivider,
  HeroLatteCupIllustration,
  RoastedBeansIllustration,
  SevenCoffeeEmblem,
} from './components/CafeVisuals';
import { CodeExportModal } from './components/CodeExportModal';
import { CartEntry, OrderTrayDrawer } from './components/OrderTrayDrawer';
import { OriginalDesignModal } from './components/OriginalDesignModal';
import { HOUSE_HIGHLIGHTS, MENU_ITEMS, MenuCategory, MenuItem } from './data/menuData';

type CategoryFilter = 'all' | MenuCategory;
type LanguageMode = 'bilingual' | 'amharic';

export default function App() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [langMode, setLangMode] = useState<LanguageMode>('bilingual');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [isDesignModalOpen, setIsDesignModalOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        item.nameAm.toLowerCase().includes(normalizedQuery) ||
        item.nameEn.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [categoryFilter, normalizedQuery]);

  const hotDrinks = useMemo(
    () => filteredItems.filter((i) => i.category === 'hot-drinks'),
    [filteredItems]
  );

  const fastFood = useMemo(
    () => filteredItems.filter((i) => i.category === 'fast-food'),
    [filteredItems]
  );

  const cartEntries: CartEntry[] = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, quantity } : null;
      })
      .filter((entry): entry is CartEntry => entry !== null);
  }, [cart]);

  const totalItemsInTray = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const incrementItem = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const decrementItem = (id: string) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const removeItem = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const clearCart = () => setCart({});

  const resetFilters = () => {
    setCategoryFilter('all');
    setSearchQuery('');
  };

  const renderMenuRow = (item: MenuItem) => {
    const qty = cart[item.id] || 0;

    return (
      <li key={item.id} className="group py-2.5">
        <div className="flex items-baseline gap-3">
          <div className="min-w-0">
            <span className="text-base sm:text-lg font-semibold tracking-wide text-[#FAF5EE]">
              {item.nameAm}
            </span>
            {langMode === 'bilingual' && (
              <span className="ml-2.5 text-sm font-medium text-[#D59638]/90">
                {item.nameEn}
              </span>
            )}
          </div>

          <span
            className="flex-1 min-w-[20px] border-b-2 border-dotted border-[#D59638]/40 mb-1 transition-colors group-hover:border-[#F4C86C]/75"
            aria-hidden="true"
          />

          <span className="text-base sm:text-lg font-bold text-[#F5CD7A] tabular-nums whitespace-nowrap shrink-0">
            {item.price} {item.currency}
          </span>

          <div className="ml-2 flex items-center gap-1 self-center shrink-0">
            {qty > 0 ? (
              <div className="flex items-center rounded-lg border border-[#D59638]/50 bg-[#1E130C]">
                <button
                  type="button"
                  onClick={() => decrementItem(item.id)}
                  className="flex h-10 w-9 items-center justify-center text-[#FAF5EE] transition-colors hover:text-[#F4C86C] focus-visible:outline-2 focus-visible:outline-[#F4C86C]"
                  aria-label={`Remove one ${item.nameEn}`}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-bold text-[#F4C86C] tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => incrementItem(item.id)}
                  className="flex h-10 w-9 items-center justify-center text-[#FAF5EE] transition-colors hover:text-[#F4C86C] focus-visible:outline-2 focus-visible:outline-[#F4C86C]"
                  aria-label={`Add one more ${item.nameEn}`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => incrementItem(item.id)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D59638]/35 bg-[#1B110B] text-[#F4C86C] transition-all duration-150 hover:border-[#F4C86C] hover:bg-[#D59638] hover:text-[#140C07] focus-visible:outline-2 focus-visible:outline-[#F4C86C]"
                aria-label={`Add ${item.nameEn} to order tray`}
              >
                <Plus className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {langMode === 'bilingual' && (
          <p className="mt-0.5 pr-16 text-xs text-[#B8A692]">{item.description}</p>
        )}
      </li>
    );
  };

  return (
    <div id="top" className="espresso-radial-bg min-h-screen flex flex-col">
      {/* Three-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#D59638]/20 bg-[#0B0705]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="text-lg font-extrabold tracking-[0.08em] text-[#FAF5EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F4C86C]"
          >
            SE<span className="gold-gradient-text">7</span>EN COFFEE
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBBAA7]" aria-label="Main navigation">
            <a
              href="#menu"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4C86C] hover:underline underline-offset-4"
            >
              Menu
            </a>
            <a
              href="#hot-drinks"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4C86C] hover:underline underline-offset-4"
            >
              Hot Drinks
            </a>
            <a
              href="#fast-food"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4C86C] hover:underline underline-offset-4"
            >
              Fast Food
            </a>
            <a
              href="#highlights"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4C86C] hover:underline underline-offset-4"
            >
              Highlights
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsTrayOpen(true)}
            className="gold-gradient-bg inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold text-[#140C07] transition-all duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Order Tray</span>
            {totalItemsInTray > 0 && (
              <span className="tabular-nums font-extrabold">({totalItemsInTray})</span>
            )}
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Brand & Showcase Section */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Authentic Brand Lockup */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex items-center gap-4 sm:gap-6">
                <SevenCoffeeEmblem className="h-16 w-16 sm:h-20 sm:w-20 shrink-0" />
                <div>
                  <h1 className="text-5xl sm:text-6xl font-extrabold tracking-[0.04em] leading-none text-white">
                    SE<span className="gold-gradient-text">7</span>EN
                  </h1>
                  <p className="mt-1.5 text-sm sm:text-base font-bold tracking-[0.38em] text-[#E5A946]">
                    COFFEE
                  </p>
                </div>
              </div>

              <div className="mt-4 flex max-w-sm items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D59638]/70" />
                <p className="text-xs font-semibold tracking-[0.28em] text-[#E2D5C5] whitespace-nowrap">
                  A COFFEE HOUSE
                </p>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D59638]/70" />
              </div>

              <div className="mt-6">
                <p className="font-serif italic text-3xl sm:text-4xl leading-snug text-white text-balance">
                  Good Coffee...{' '}
                  <span className="relative inline-block gold-gradient-text pr-1">
                    Good Mood...
                    <svg
                      viewBox="0 0 220 16"
                      fill="none"
                      className="absolute -bottom-2 left-0 w-full h-3"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12C64 2 148 2 216 9"
                        stroke="#E5A946"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </p>
                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#C9B9A6]">
                  Freshly roasted Ethiopian Highland Arabica, traditional spiced brews, and warm
                  fast food crafted to order every day.
                </p>
              </div>

              {/* Hero Actions & Language Mode */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#menu"
                  className="gold-gradient-bg inline-flex min-h-[42px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-bold text-[#140C07] transition-all duration-150 hover:brightness-105 whitespace-nowrap shrink-0"
                >
                  Explore Menu
                </a>

                <div
                  className="inline-flex items-center rounded-lg border border-[#D59638]/30 bg-[#150E0A] p-1"
                  role="group"
                  aria-label="Menu Language Display"
                >
                  <button
                    type="button"
                    onClick={() => setLangMode('bilingual')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      langMode === 'bilingual'
                        ? 'bg-[#E5A946] text-[#140C07]'
                        : 'text-[#C9B9A6] hover:text-white'
                    }`}
                  >
                    Bilingual (AM / EN)
                  </button>
                  <button
                    type="button"
                    onClick={() => setLangMode('amharic')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      langMode === 'amharic'
                        ? 'bg-[#E5A946] text-[#140C07]'
                        : 'text-[#C9B9A6] hover:text-white'
                    }`}
                  >
                    አማርኛ Only
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCodeModalOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D59638]/35 bg-[#150E0A] px-4 py-2 text-xs font-semibold text-[#F4C86C] transition-colors hover:border-[#F4C86C] hover:bg-[#1E130C] whitespace-nowrap shrink-0"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>HTML / CSS / JS Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsDesignModalOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-transparent px-4 py-2 text-xs font-semibold text-[#E2D5C5] transition-colors hover:border-[#D59638]/50 hover:text-white whitespace-nowrap shrink-0"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Original Design</span>
                </button>
              </div>
            </div>

            {/* Right Column: Latte Art Mug Showcase */}
            <div className="flex lg:col-span-5">
              <div className="flex w-full flex-col justify-between rounded-2xl border border-[#D59638]/30 bg-gradient-to-b from-[#170F0A] to-[#0E0805] p-6">
                <div className="flex flex-1 items-center justify-center py-2">
                  <HeroLatteCupIllustration className="w-full max-w-[360px]" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#D59638]/20 pt-3 text-xs text-[#C9B9A6]">
                  <span>Single-Origin Highland Roast</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F4C86C] font-medium">Pulled Fresh Daily</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Organized Menu Section */}
        <section id="menu" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          {/* Interactive Menu Controls */}
          <div className="mb-10 flex flex-col gap-4 border-y border-[#D59638]/20 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#D59638]/25 bg-[#150E0A] p-1"
              role="group"
              aria-label="Filter menu categories"
            >
              {(
                [
                  { key: 'all', label: 'All Menu' },
                  { key: 'hot-drinks', label: 'Hot Drinks' },
                  { key: 'fast-food', label: 'Fast Food' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategoryFilter(tab.key)}
                  className={`rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === tab.key
                      ? 'bg-[#E5A946] text-[#140C07]'
                      : 'text-[#C9B9A6] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A79480]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Amharic or English..."
                aria-label="Search menu items"
                className="w-full rounded-lg border border-[#D59638]/30 bg-[#150E0A] py-2 pl-9 pr-9 text-sm text-white placeholder:text-[#8E7C69] focus:border-[#E5A946] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#A79480] hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-[#D59638]/35 bg-[#130C08] px-6 py-14 text-center">
              <p className="text-lg font-semibold text-white">No menu items matched "{searchQuery}"</p>
              <p className="mt-1.5 text-sm text-[#C9B9A6]">
                Try searching for "ቡና", "Espresso", "Ertib", or clear your filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="gold-gradient-bg mt-5 rounded-lg px-5 py-2 text-sm font-bold text-[#140C07]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {/* Hot Drinks Gold-Framed Card */}
              {hotDrinks.length > 0 && (
                <div
                  id="hot-drinks"
                  className="relative rounded-2xl border border-[#D59638]/55 bg-[#130C08]/95 px-5 pt-11 pb-7 sm:px-9 sm:pt-12 sm:pb-9"
                >
                  {/* Signature Gold Header Tab */}
                  <div className="gold-gradient-bg absolute -top-6 left-5 sm:left-8 inline-flex items-center gap-3 rounded-full py-1.5 pl-2 pr-7 shadow-lg">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4C86C]/60 bg-[#140C08] text-[#F4C86C]">
                      <Coffee className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#140C08]">
                      Hot Drinks
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <ul className="divide-y divide-white/5 lg:col-span-8">
                      {hotDrinks.map(renderMenuRow)}
                    </ul>

                    <aside className="flex flex-col items-center justify-center border-t border-[#D59638]/20 pt-6 text-center lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <p className="font-serif italic text-3xl sm:text-4xl leading-tight text-white">
                        Sip
                        <span className="block gold-gradient-text">The</span>
                        <span className="block gold-gradient-text">Difference</span>
                      </p>
                      <svg
                        viewBox="0 0 180 14"
                        fill="none"
                        className="mt-1.5 h-3 w-40"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 10C58 2 122 2 174 8"
                          stroke="#E5A946"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <RoastedBeansIllustration className="mt-5 h-24 w-36" />
                      <p className="mt-3 max-w-[220px] text-xs leading-relaxed text-[#B8A692]">
                        Aromatic highland coffee, ginger-spiced qishir, and creamy roasted peanut blends.
                      </p>
                    </aside>
                  </div>
                </div>
              )}

              {/* Fast Food Gold-Framed Card */}
              {fastFood.length > 0 && (
                <div
                  id="fast-food"
                  className="relative rounded-2xl border border-[#D59638]/55 bg-[#130C08]/95 px-5 pt-11 pb-7 sm:px-9 sm:pt-12 sm:pb-9"
                >
                  {/* Signature Gold Header Tab */}
                  <div className="gold-gradient-bg absolute -top-6 left-5 sm:left-8 inline-flex items-center gap-3 rounded-full py-1.5 pl-2 pr-7 shadow-lg">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4C86C]/60 bg-[#140C08] text-[#F4C86C]">
                      <Utensils className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#140C08]">
                      Fast Food
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <ul className="divide-y divide-white/5 lg:col-span-8">
                      {fastFood.map(renderMenuRow)}
                    </ul>

                    <aside className="flex flex-col items-center justify-center border-t border-[#D59638]/20 pt-6 text-center lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <BurgerAndFriesIllustration className="w-full max-w-[240px]" />
                      <p className="mt-3 text-sm font-serif italic text-[#F4C86C]">
                        Prepared Hot &amp; Fresh
                      </p>
                      <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-[#B8A692]">
                        Savory egg firfir, crisp toasted sandwiches, and Addis-style ertib wraps.
                      </p>
                    </aside>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Gold Wave Transition & House Highlights Footer */}
      <GoldWaveDivider />

      <footer id="highlights" className="bg-[#080504] pb-12 pt-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 divide-y divide-[#D59638]/25 md:grid-cols-3 md:divide-x md:divide-y-0">
            {HOUSE_HIGHLIGHTS.map((item, idx) => {
              const Icon = idx === 0 ? Award : idx === 1 ? Coffee : Leaf;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center justify-center px-6 py-5 text-center"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 text-[#E5A946]" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[#FAF5EE]">{item.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs text-[#B8A692]">{item.subtitle}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D59638]/55" />
            <p className="text-center text-xs sm:text-sm font-semibold tracking-[0.26em] text-[#E5A946]">
              SE7EN COFFEE — YOUR PERFECT BREAK
            </p>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D59638]/55" />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#9C8A78]">
            <a href="#top" className="transition-colors hover:text-[#F4C86C]">
              Back to Top
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setIsCodeModalOpen(true)}
              className="transition-colors hover:text-[#F4C86C]"
            >
              Export HTML / CSS / JS
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setIsDesignModalOpen(true)}
              className="transition-colors hover:text-[#F4C86C]"
            >
              View Original Design
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
      <OrderTrayDrawer
        isOpen={isTrayOpen}
        onClose={() => setIsTrayOpen(false)}
        entries={cartEntries}
        onIncrement={incrementItem}
        onDecrement={decrementItem}
        onRemove={removeItem}
        onClear={clearCart}
      />

      <CodeExportModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
      />

      <OriginalDesignModal
        isOpen={isDesignModalOpen}
        onClose={() => setIsDesignModalOpen(false)}
      />
    </div>
  );
}
