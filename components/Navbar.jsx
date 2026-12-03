"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  Menu,
  X,
} from "lucide-react";
import { navLinks } from "@/data/content";
import { catalogue, categoryList } from "@/data/products";
import MediaSlot from "./MediaSlot";
import TopBar from "./TopBar";
import QuoteModal from "./QuoteModal";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "918587901795";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Arya Display Rack, I would like to know more about your products."
)}`;

export function Logo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-3 py-2"
      aria-label="Arya Insulation Pvt. Ltd. – Home"
    >
      <img
        src="/logo.webp"
        alt="ARYA"
        width={60}
        height={60}
        className="h-[60px] w-auto shrink-0 object-contain"
      />

      <div className="flex flex-col justify-center leading-tight">
        <span className="whitespace-nowrap text-[18px] font-extrabold tracking-tight text-navy xl:text-[20px]">
          Arya Insulation <span className="text-brand">Pvt. Ltd.</span>
        </span>

        <span className="mt-1 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.22em] text-navy/70">
          Retail Display Rack · New Delhi
        </span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [activeCat, setActiveCat] = useState(categoryList[0]?.slug || "");

  const openQuote = () => {
    setMega(false);
    setMenuOpen(false);
    setQuoteOpen(true);
  };

  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  const isProductRoute = useMemo(() => {
    if (pathname === "/products" || pathname.startsWith("/products/")) {
      return true;
    }

    const isCategoryPage = categoryList.some(
      (category) =>
        pathname === `/${category.slug}` ||
        pathname.startsWith(`/${category.slug}/`)
    );

    const isProductDetailPage = catalogue.some(
      (product) =>
        pathname === `/${product.slug}` ||
        pathname.startsWith(`/${product.slug}/`)
    );

    return isCategoryPage || isProductDetailPage;
  }, [pathname]);

  const isActive = (link) => {
    if (link.href === "/") {
      return pathname === "/";
    }

    if (link.dropdown) {
      return pathname === link.href || isProductRoute;
    }

    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  };

  const isCategoryActive = (slug) => {
    return pathname === `/${slug}` || pathname.startsWith(`/${slug}/`);
  };

  useEffect(() => {
    const matchedCategory = categoryList.find((category) =>
      isCategoryActive(category.slug)
    );

    if (matchedCategory) {
      setActiveCat(matchedCategory.slug);
      return;
    }

    const matchedProduct = catalogue.find(
      (product) =>
        pathname === `/${product.slug}` ||
        pathname.startsWith(`/${product.slug}/`)
    );

    if (matchedProduct) {
      const productCategory = categoryList.find(
        (category) => category.name === matchedProduct.category
      );

      if (productCategory) {
        setActiveCat(productCategory.slug);
      }
    }
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setMega(false);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setMenuOpen(false);
    setMobileProducts(false);
    setQuoteOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mega) return;

    const onClick = (e) => {
      if (!e.target.closest("header")) {
        setMega(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setMega(false);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [mega]);

  const catProducts = useMemo(() => {
    const name = categoryList.find(
      (category) => category.slug === activeCat
    )?.name;

    return catalogue.filter((product) => product.category === name);
  }, [activeCat]);

  const activeCategory = categoryList.find(
    (category) => category.slug === activeCat
  );

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      onMouseLeave={() => setMega(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mega || menuOpen
          ? "bg-white/95 shadow-glass backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`grid transition-all duration-300 ${
          scrolled ? "invisible grid-rows-[0fr]" : "visible grid-rows-[1fr]"
        }`}
      >
        <div className="overflow-hidden">
          <TopBar />
        </div>
      </div>

      <div className="section-pad flex h-[84px] items-center justify-between gap-3">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/60 bg-white/70 px-2 py-1.5 shadow-sm backdrop-blur-md xl:flex 2xl:gap-3 2xl:px-3">
          {navLinks.map((link) => {
            const active = isActive(link);

            return (
              <Link
                key={link.label}
                href={link.href}
                onMouseEnter={() => setMega(!!link.dropdown)}
                onFocus={() => setMega(!!link.dropdown)}
                aria-current={active ? "page" : undefined}
                aria-haspopup={link.dropdown ? "true" : undefined}
                className={`relative flex items-center gap-1 whitespace-nowrap px-3.5 py-2 text-[16.5px] font-semibold transition-colors hover:text-navy 2xl:px-4 ${
                  active || (link.dropdown && mega)
                    ? "text-navy"
                    : "text-sky-600"
                }`}
              >
                {link.label}

                {link.dropdown && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      mega ? "rotate-180" : ""
                    }`}
                  />
                )}

                {active && (
                  <motion.span
                    layoutId="underline"
                    className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-navy"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Tablet and desktop */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-bold text-[#073b1c] transition hover:bg-[#1ebe5a] 2xl:px-5"
            >
              <FaWhatsapp className="h-6 w-6 text-white" aria-hidden="true" />
              <span className="hidden 2xl:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={openQuote}
              className="btn-orange whitespace-nowrap !px-5 !py-3"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Phone and tablet menu toggle */}
          <button
            type="button"
            className="grid h-11 w-11 place-items-center text-navy xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mega Menu (desktop only) */}
      {mega && (
        <div className="pointer-events-none absolute inset-x-0 top-full hidden xl:block">
          <div
            className={`pointer-events-auto mx-auto grid max-w-[1300px] grid-cols-[280px_minmax(0,1fr)] grid-rows-[minmax(0,1fr)] gap-6 overflow-hidden rounded-b-[28px] border-t border-[#e6ecf7] bg-white p-6 shadow-[0_24px_60px_rgba(20,40,90,0.18)] xl:grid-cols-[360px_minmax(0,1fr)] ${
              scrolled
                ? "h-[min(560px,calc(100vh-160px))]"
                : "h-[min(560px,calc(100vh-200px))]"
            }`}
          >
            {/* Categories List */}
            <div className="min-h-0 overflow-y-auto overscroll-contain rounded-2xl border border-[#e6ecf7] bg-[#f6f8fc] p-4">
              <div className="flex items-center justify-between border-b border-[#e6ecf7] pb-3">
                <span className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-wider text-navy">
                  <LayoutGrid className="h-4 w-4 text-brand" />
                  Categories
                </span>

                <span className="rounded-full bg-[#e7ecf6] px-2.5 py-0.5 text-[12px] font-bold text-navy">
                  {categoryList.length}
                </span>
              </div>

              <ul className="mt-3 space-y-2">
                {categoryList.map((category) => {
                  const active = activeCat === category.slug;

                  return (
                    <li key={category.slug}>
                      <Link
                        href={`/${category.slug}`}
                        onMouseEnter={() => setActiveCat(category.slug)}
                        onFocus={() => setActiveCat(category.slug)}
                        aria-current={
                          isCategoryActive(category.slug) ? "page" : undefined
                        }
                        className={`flex items-center gap-3 rounded-xl p-2.5 transition ${
                          active
                            ? "bg-navy text-white"
                            : "bg-white text-navy hover:bg-white/70"
                        }`}
                      >
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white">
                          <MediaSlot
                            src={category.image}
                            alt={category.name}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-[14.5px] font-bold leading-snug">
                            {category.name}
                          </span>

                          <span
                            className={`block text-[12px] ${
                              active ? "text-white/70" : "text-navy/55"
                            }`}
                          >
                            {category.count} Products
                          </span>
                        </span>

                        <ArrowRight
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-brand" : "text-navy/40"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Products List */}
            <div className="flex min-h-0 min-w-0 flex-col">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[16px] font-extrabold text-navy">
                  {activeCategory?.name}
                </h3>

                <div className="flex gap-4 text-[13px] font-bold">
                  <Link
                    href={`/${activeCat}`}
                    className="text-brand hover:underline"
                  >
                    View category
                  </Link>

                  <Link href="/products" className="text-navy hover:text-brand">
                    All products
                  </Link>
                </div>
              </div>

              {/* key resets the scroll position when the category changes */}
              <ul
                key={activeCat}
                className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-y-auto overscroll-contain pb-2 pr-2"
              >
                {catProducts.map((product, index) => (
                  <li key={product.slug}>
                    <Link
                      href={`/${product.slug}`}
                      className="group flex h-full items-center gap-3 rounded-2xl border border-[#e6ecf7] bg-white p-3 transition hover:border-brand hover:shadow-md"
                    >
                      <span className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl border border-[#eef2fa] bg-white">
                        <MediaSlot
                          src={product.image}
                          alt={product.title}
                          className="absolute inset-0 h-full w-full object-contain p-1"
                        />
                      </span>

                      <span className="min-w-0">
                        <span className="block text-[11px] font-extrabold tracking-wider text-brand">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="block text-[14px] font-semibold leading-snug text-navy">
                          {product.title}
                        </span>

                        <span className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-navy/60 group-hover:text-brand">
                          View Product
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Phone and Tablet Menu */}
      {menuOpen && (
        <div
          className={`overflow-y-auto overscroll-contain border-t bg-white px-6 pb-6 pt-3 xl:hidden ${
            scrolled
              ? "max-h-[calc(100dvh-84px)]"
              : "max-h-[calc(100dvh-140px)]"
          }`}
        >
          {navLinks.map((link) => {
            const active = isActive(link);

            return link.dropdown ? (
              <div key={link.label}>
                <div className="flex items-center justify-between">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 pl-3 text-sm font-semibold transition-colors hover:text-navy ${
                      active ? "text-navy" : "text-sky-500"
                    }`}
                  >
                    {link.label}
                  </Link>

                  <button
                    type="button"
                    aria-label="Show categories"
                    aria-expanded={mobileProducts}
                    onClick={() => setMobileProducts(!mobileProducts)}
                    className={`p-2 transition-colors hover:text-navy ${
                      active || mobileProducts ? "text-navy" : "text-sky-500"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileProducts ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {mobileProducts && (
                  <div className="mb-2 ml-3 border-l-2 border-brand/30 pl-3 md:grid md:grid-cols-2 md:gap-x-6">
                    {categoryList.map((category) => {
                      const categoryActive = isCategoryActive(category.slug);

                      return (
                        <Link
                          key={category.slug}
                          href={`/${category.slug}`}
                          aria-current={categoryActive ? "page" : undefined}
                          className={`block py-2 text-[13.5px] transition-colors ${
                            categoryActive
                              ? "font-bold text-navy"
                              : "text-sky-500 hover:text-navy"
                          }`}
                        >
                          {category.name}{" "}
                          <span
                            className={
                              categoryActive
                                ? "text-navy/70"
                                : "text-sky-500/70"
                            }
                          >
                            ({category.count})
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`block border-l-2 py-3 pl-3 text-sm font-semibold transition-colors ${
                  active
                    ? "border-navy text-navy"
                    : "border-transparent text-sky-500 hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Phones only: tablets already show these in the header */}
          <div className="md:hidden">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#073b1c]"
            >
              <FaWhatsapp size={28} aria-hidden="true" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={openQuote}
              className="btn-orange mt-3 w-full justify-center"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <QuoteModal open={quoteOpen} onClose={closeQuote} />
    </motion.header>
  );
}