import { useInView } from '../../hooks/useInView'
import Button from '../primitives/Button'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'
import { SITE } from '../../siteConfig'

export default function TrabalheConoscoSection() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -10% 0px', threshold: 0.1 })
  const formUrl = SITE.trabalheConosco.formUrl?.trim() || '#'
  const hasForm = Boolean(SITE.trabalheConosco.formUrl && SITE.trabalheConosco.formUrl.trim().length > 0)

  return (
    <section
      id="trabalhe-conosco"
      ref={ref}
      className={`relative overflow-hidden py-16 md:py-24 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      
      <div aria-hidden className="absolute inset-0">
        <img
          src="/assets/Banner.png"
          alt=""
          className="h-full w-full object-cover object-center"
          style={{ filter: 'blur(3px)', transform: 'scale(1.05)' }}
        />
      </div>

      
      <div
        aria-hidden
        className="absolute inset-0 bg-black/60"
      />

      
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-24 md:h-32"
        style={{
          background: 'linear-gradient(to bottom, rgb(var(--bg)), transparent)',
        }}
      />

      
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-24 md:h-32"
        style={{
          background: 'linear-gradient(to top, rgb(var(--bg)), transparent)',
        }}
      />

      <Container className="relative z-10">
        <div className="overflow-hidden rounded-3xl border border-[rgb(var(--gold))]/30 bg-gradient-to-b from-white/10 to-white/5 p-8 shadow-[0_30px_90px_rgba(0,0,0,.4)] md:p-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7 [&_h2]:uppercase [&_h2]:font-black [&_h2]:tracking-tighter [&_p]:text-xl [&_p]:mt-6 [&_p]:opacity-80 [&_h2]:text-4xl md:[&_h2]:text-5xl">
              <SectionHeading
                title="Trabalhe conosco"
                subtitle="Faça parte de uma equipe que valoriza técnica, atendimento e ambiente. Na Felix Barbershop você cresce com a gente."
              />

              <ul className="mt-6 grid gap-3 text-sm text-white/80">
                {[
                  'Ambiente organizado e profissional',
                  'Oportunidade de crescimento',
                  'Equipe que valoriza seu trabalho',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[rgb(var(--gold))]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={hasForm ? formUrl : '#'}
                  target={hasForm ? '_blank' : undefined}
                  rel={hasForm ? 'noreferrer noopener' : undefined}
                  className="inline-flex w-full justify-center sm:w-auto"
                  aria-label={hasForm ? 'Abrir formulário para trabalhar conosco' : 'Formulário de candidatura'}
                >
                  <Button className="w-full py-4 text-base sm:w-auto sm:px-8">
                    Quero me candidatar
                  </Button>
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-6 text-center md:p-8">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                  src= "/videos/TrabalheConosco.mp4"
                  title=""
                />
                
                
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
