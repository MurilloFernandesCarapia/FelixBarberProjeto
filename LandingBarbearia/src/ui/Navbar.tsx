import { useState } from 'react'
import Container from './primitives/Container'
import { buildWhatsAppLink, SITE } from '../siteConfig'

const navItems = [
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Localização', href: '#tour' },
  { label: 'Planos', href: '#planos' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Quem somos', href: '#quem-somos' },
  { label: 'Trabalhe conosco', href: '#trabalhe-conosco' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-xl">
      <Container className="flex h-14 min-h-[56px] items-center justify-between md:h-16">
        <a href="#topo" className="group inline-flex items-center gap-2 min-h-[44px]">
          <img
            src="/assets/Logo.png"
            alt=""
            className="h-9 w-9 rounded-full object-cover transition group-hover:opacity-90 md:h-10 md:w-10"
            width={40}
            height={40}
          />
          <span className="leading-tight block">
            <span className="block text-sm font-semibold tracking-tight">{SITE.brand.name}</span>
            <span className="block text-xs text-white/60">{SITE.brand.tagline}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/75 transition hover:bg-white/5 hover:text-white min-h-[44px] inline-flex items-center"
            >
              {item.label}
            </a>
          ))}
          <a
            href={buildWhatsAppLink('Olá! Gostaria de agendar um serviço na Felix Barbershop.')}
            target="_blank"
            rel="noreferrer noopener"
            className="ml-2 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[rgb(var(--gold))] px-4 py-2.5 text-sm font-semibold text-black transition hover:scale-[1.02] hover:shadow-[0_18px_60px_rgba(76,166,118,0.25)] active:scale-[0.99]"
          >
            Agendar
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="grid min-h-[44px] min-w-[44px] place-items-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            <span className="sr-only">{menuOpen ? 'Fechar' : 'Menu'}</span>
            {menuOpen ? (
              <span className="text-lg" aria-hidden>×</span>
            ) : (
              <span className="flex flex-col gap-1.5" aria-hidden>
                <span className="block h-0.5 w-5 bg-current rounded" />
                <span className="block h-0.5 w-5 bg-current rounded" />
                <span className="block h-0.5 w-5 bg-current rounded" />
              </span>
            )}
          </button>
          <a
            href={buildWhatsAppLink('Olá! Gostaria de agendar um serviço na Felix Barbershop.')}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-[rgb(var(--gold))] px-4 py-2.5 text-sm font-semibold text-black transition active:scale-[0.99]"
          >
            Agendar
          </a>
        </div>
      </Container>

      {/* Menu mobile (drawer) */}
      {menuOpen && (
        <div className="absolute left-0 right-0 top-full z-40 border-t border-white/10 bg-black/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 md:px-6" aria-label="Navegação mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[48px] flex items-center rounded-xl px-4 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

