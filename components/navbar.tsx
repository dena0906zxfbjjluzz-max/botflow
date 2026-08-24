import Link from "next/link";
import { WHATSAPP, WHATSAPP_MSG } from "@/lib/datos";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-surface-900/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white">
            B
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Bot<span className="text-brand-400">Flow</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
          <a href="#servicios" className="transition hover:text-white">
            Servicios
          </a>
          <a href="#planes" className="transition hover:text-white">
            Planes
          </a>
          <a href="#como-funciona" className="transition hover:text-white">
            Cómo funciona
          </a>
          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>
        </nav>
        <a
          href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Demo gratis
        </a>
      </div>
    </header>
  );
}
