"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import DownloadButton from "./DownloadButton";
import { PRODUCT_LIST, type Product } from "@/lib/products";
import { trackEvent } from "@/lib/analytics";

function ProductItem({
  product,
  onNavigate,
}: {
  product: Product;
  onNavigate: () => void;
}) {
  const soon = product.status === "Coming soon";
  return (
    <a
      href={product.path}
      onClick={() => {
        trackEvent("nav_product_clicked", { product: product.id });
        onNavigate();
      }}
      className="group flex gap-4 rounded-md p-3 transition-colors hover:bg-surface"
    >
      <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-md ${product.tile}`}>
        <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d={product.icon} />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block font-medium text-ink">{product.name}</span>
        <span className="mt-1 flex flex-wrap items-center gap-2 text-sm text-ink">
          {product.kind}
          <span
            className={`rounded px-1.5 py-0.5 text-[11px] font-medium leading-none ${
              soon ? "border border-hairline text-body-mid" : "bg-ink text-white"
            }`}
          >
            {product.status}
          </span>
        </span>
        <span className="mt-1 block text-sm leading-snug text-body-mid">{product.summary}</span>
      </span>
    </a>
  );
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Close the Products menu on Escape, on a click outside it, and on navigation.
  useEffect(() => {
    if (!isProductsOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsProductsOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!productsRef.current?.contains(e.target as Node)) setIsProductsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [isProductsOpen]);
  useEffect(() => setIsProductsOpen(false), [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Learn", href: "/learn" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white border-b border-hairline"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-3 group"
            onClick={(e) => {
              if (isHomePage) {
                e.preventDefault();
                document
                  .querySelector("#hero")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            <Image
              src="/logo-full.png"
              alt="Investigation Flow"
              width={600}
              height={127}
              priority
              sizes="200px"
              className="h-9 md:h-10 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div
              ref={productsRef}
              className="relative"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={isProductsOpen}
                aria-controls="products-menu"
                onClick={() => setIsProductsOpen((o) => !o)}
                className="flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-body-mid"
              >
                Products
                <svg
                  className={`h-4 w-4 transition-transform ${isProductsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isProductsOpen && (
                // pt-3 bridges the gap so the menu stays open while the pointer moves down.
                <div id="products-menu" className="absolute left-1/2 top-full z-10 -translate-x-1/2 pt-3">
                  <div className="w-[min(640px,calc(100vw-48px))] rounded-lg border border-hairline bg-canvas p-3 shadow-layered">
                    <p className="eyebrow-sm px-3 pb-2 pt-1">Products</p>
                    <div className="grid gap-1 md:grid-cols-2">
                      {PRODUCT_LIST.map((p) => (
                        <ProductItem key={p.id} product={p} onNavigate={() => setIsProductsOpen(false)} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={
                  link.href.startsWith("#")
                    ? isHomePage
                      ? link.href
                      : `/${link.href}`
                    : link.href
                }
                onClick={(e) => {
                  if (link.href.startsWith("#") && isHomePage) {
                    e.preventDefault();
                    document
                      .querySelector(link.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="text-sm font-medium text-ink transition-colors hover:text-body-mid"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <DownloadButton className="btn-primary inline-flex items-center gap-2" />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className={`w-6 h-6 ${
                isScrolled ? "text-slate-900" : "text-slate-900"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        // Header is h-20 (5rem); cap the panel to the rest of the screen and
        // let it scroll so the bottom (Download button) stays reachable.
        <div className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-white border-t border-hairline shadow-layered animate-fade-in">
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
            <div className="border-b border-hairline pb-4">
              <p className="eyebrow-sm pb-1">Products</p>
              <div className="-mx-3">
                {PRODUCT_LIST.map((p) => (
                  <ProductItem key={p.id} product={p} onNavigate={() => setIsMobileMenuOpen(false)} />
                ))}
              </div>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={
                  link.href.startsWith("#")
                    ? isHomePage
                      ? link.href
                      : `/${link.href}`
                    : link.href
                }
                onClick={(e) => {
                  if (link.href.startsWith("#") && isHomePage) {
                    e.preventDefault();
                    document
                      .querySelector(link.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                  setIsMobileMenuOpen(false);
                }}
                className="block text-slate-700 font-medium hover:text-body-mid transition-colors py-2"
              >
                {link.name}
              </a>
            ))}
            <DownloadButton className="btn-primary inline-flex items-center justify-center gap-2 w-full" />
          </div>
        </div>
      )}
    </nav>
  );
}
