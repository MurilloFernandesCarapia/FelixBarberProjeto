import Container from './primitives/Container'
import { SITE } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <Container className="flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-white/70">
          <span className="font-semibold text-white">
            {SITE.brand.name} — {SITE.brand.tagline}
          </span>
          <div className="mt-2 flex flex-col gap-1 text-xs text-white/60">
            <span>{SITE.footer.address}</span>
            <span>
              {SITE.footer.whatsappLabel} | {SITE.footer.instagramLabel} | {SITE.footer.hours}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm md:justify-end">
          <a href="#diferenciais" className="text-white/70 hover:text-white">
            Diferenciais
          </a>
          <a href="#tour" className="text-white/70 hover:text-white">
            Localização
          </a>
          <a href="#planos" className="text-white/70 hover:text-white">
            Planos
          </a>
          <a href="#avaliacoes" className="text-white/70 hover:text-white">
            Avaliações
          </a>
          <a href="#quem-somos" className="text-white/70 hover:text-white">
            Quem somos
          </a>
          <a href="#trabalhe-conosco" className="text-white/70 hover:text-white">
            Trabalhe conosco
          </a>
          <a href="#agendar" className="text-white/70 hover:text-white">
            Agendar
          </a>
          <a href="#privacidade" className="text-white/70 hover:text-white">
            Política de Privacidade
          </a>
        </div>
      </Container>
    </footer>
  )
}

