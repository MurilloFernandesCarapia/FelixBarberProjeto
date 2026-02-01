import { useParallax } from '../../hooks/useParallax'
import Container from '../primitives/Container'
import Button from '../primitives/Button'
import { buildWhatsAppLink, SITE } from '../../siteConfig'

export default function HeroSection() {
  const { ref, offset } = useParallax({ speed: 0.32, maxPx: 160 })
  const whatsappAgendar = buildWhatsAppLink('Olá! Gostaria de agendar um serviço na Felix Barbershop.')
  const whatsappDuvida = buildWhatsAppLink('Olá! Gostaria de tirar algumas dúvidas com a equipe da Felix Barbershop.')

  const hasVideo = Boolean(SITE.hero.videoUrl && SITE.hero.videoUrl.trim().length > 0)

  return (
    <section id="topo" ref={ref} aria-label="Apresentação" className="relative overflow-hidden">
      
      {hasVideo ? (
        <div aria-hidden="true" className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover blur-[3px]"
            src={SITE.hero.videoUrl}
            title=""
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            transform: `translate3d(0, ${offset}px, 0)`,
            backgroundImage:
              "linear-gradient(to bottom, rgba(0,0,0,.70), rgba(0,0,0,.85)), url('/assets/hero-bg.svg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}

      
      {hasVideo && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80"
        />
      )}

      
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 10%, rgba(76,166,118,.20), transparent 40%), radial-gradient(circle at 80% 20%, rgba(255,255,255,.10), transparent 40%)',
        }}
      />

      {/* Gradiente na base do Hero para transição suave com a seção seguinte */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 md:h-52"
        style={{
          background: 'linear-gradient(to top, rgb(var(--bg)), transparent 60%)',
        }}
      />

      <Container className="relative pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            

            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-6xl uppercase font-black">
              {SITE.brand.name} — {SITE.brand.tagline}.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
              <span className= "font-bold">Agende seu horário em poucos cliques e viva uma experiência completa:</span> ambiente confortável, profissionais qualificados, atendimento organizado e planos de assinatura que ajudam você a economizar todo mês. Se preferir, fale direto com nossa equipe pelo WhatsApp e tire qualquer dúvida antes de confirmar.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a href={whatsappAgendar} target="_blank" rel="noreferrer noopener" className="inline-flex w-full min-h-[48px] sm:w-auto sm:min-h-0">
                <Button className="w-full min-h-[48px] px-8 py-4 text-base sm:w-auto sm:min-h-0 md:px-10 md:py-5 md:text-lg">
                  Agendar Agora
                </Button>
              </a>
              <a href={whatsappDuvida} target="_blank" rel="noreferrer noopener" className="inline-flex w-full min-h-[48px] sm:w-auto sm:min-h-0">
                <Button variant="secondary" className="w-full min-h-[48px] px-6 py-4 sm:w-auto sm:min-h-0 sm:px-11">
                  Falar com a Equipe
                </Button>
              </a>
            </div>

          </div>

          <div className="md:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_30px_90px_rgba(0,0,0,.55)]">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to bottom, rgba(0,0,0,.20), rgba(0,0,0,.78)), url('/assets/hero-bg.svg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

