import { useInView } from '../../hooks/useInView'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'
import { SITE } from '../../siteConfig'

export default function QuemSomosSection() {
  const { ref: sectionRef, inView: sectionInView } = useInView<HTMLElement>({
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.08,
  })

  const reveal = (delay: number) =>
    `transition-all duration-700 ease-out ${sectionInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
  const revealRight = (delay: number) =>
    `transition-all duration-700 ease-out ${sectionInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`

  return (
    <section
      id="quem-somos"
      ref={sectionRef}
      className="relative overflow-hidden py-20 md:py-28"
    >
      {/* Fundo sutil: grid de pontos */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(var(--gold)) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />
      {/* Barra dourada decorativa à esquerda */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-1/4 bottom-1/4 z-0 w-px bg-gradient-to-b transparent via-[rgb(var(--gold))]/30 to-transparent"
      />
      {/* Gradiente suave nas bordas */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-20 md:h-28"
        style={{
          background: 'linear-gradient(to bottom, rgb(var(--bg)), transparent)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-20 md:h-28"
        style={{
          background: 'linear-gradient(to top, rgb(var(--bg)), transparent)',
        }}
      />

      <Container className="relative z-10">
        <div className="grid gap-12 md:grid-cols-12 md:items-center md:gap-16">
          {/* Coluna texto */}
          <div className="md:col-span-6 md:order-2">
            <div className={`max-w-xl ${reveal(0)}`} style={{ transitionDelay: '0ms' }}>
              <SectionHeading
                title="A Felix Barbershop"
                subtitle="Uma barbearia pensada para quem valoriza estilo, conforto e um atendimento que faz diferença."
              />
            </div>

            <blockquote
              className={`mt-8 border-l-2 border-[rgb(var(--gold))]/60 pl-6 ${reveal(80)}`}
              style={{ transitionDelay: '80ms' }}
            >
              <p className="text-lg font-medium italic leading-relaxed text-white/90 md:text-xl">
                &ldquo;{SITE.quemSomos.quote}&rdquo;
              </p>
            </blockquote>

            <p
              className={`mt-8 text-pretty text-sm leading-relaxed text-white/75 md:text-base ${reveal(160)}`}
              style={{ transitionDelay: '160ms' }}
            >
              {SITE.quemSomos.story}
            </p>

            <ul
              className={`mt-10 grid gap-3 sm:grid-cols-2 ${reveal(240)}`}
              style={{ transitionDelay: '240ms' }}
            >
              {SITE.quemSomos.valores.map((valor, i) => (
                <li key={valor} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgb(var(--gold))]/40 bg-[rgb(var(--gold))]/10 text-sm font-semibold text-[rgb(var(--gold))]">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-white/90">{valor}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna foto — moldura sofisticada com revelação lateral */}
          <div className="md:col-span-6 md:order-1">
            <div
              className={`relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,.5)] ${revealRight(0)}`}
              style={{ transitionDelay: '0ms' }}
            >
              {/* Borda dourada sutil no canto */}
              <div
                aria-hidden
                className="absolute left-0 top-0 z-20 h-24 w-24 border-l-2 border-t-2 border-[rgb(var(--gold))]/40 rounded-tl-3xl"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <img
                src={SITE.quemSomos.imageUrl}
                alt="Espaço Felix Barbershop"
                className={`aspect-[4/5] w-full object-cover object-center transition-all duration-1000 ease-out ${sectionInView ? 'scale-100' : 'scale-105'}`}
                width={600}
                height={750}
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 text-white">
                <span className="text-xs font-semibold uppercase tracking-widest text-[rgb(var(--gold))]">
                  Desde 2024
                </span>
                <p className="mt-1 text-sm font-medium text-white/90">
                  São Bernardo do Campo · SP
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
