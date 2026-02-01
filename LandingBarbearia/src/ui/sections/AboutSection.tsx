import { useInView } from '../../hooks/useInView'
import { useParallax } from '../../hooks/useParallax'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'
import Button from '../primitives/Button'

export default function AboutSection() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '0px 0px -15% 0px' })
  const p = useParallax<HTMLDivElement>({ speed: 0.22, maxPx: 90 })

  return (
    <section id="sobre" className="relative py-16 md:py-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div
            ref={ref as any}
            className={[
              'md:col-span-6',
              'transition duration-700',
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
            ].join(' ')}
          >
            <SectionHeading
              title="Tradição, técnica moderna e presença."
              subtitle="Unimos o clássico ao contemporâneo para criar um ritual de cuidado masculino. Você chega com uma ideia e sai com identidade."
            />

            <ul className="mt-6 grid gap-3 text-sm text-white/70">
              {[
                'Diagnóstico do seu estilo e do formato do rosto',
                'Acabamento detalhado e finalização profissional',
                'Pontualidade e experiência consistente',
              ].map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[rgb(var(--gold))]" />
                  <span className="leading-relaxed">{x}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contato">
                <Button>Quero agendar</Button>
              </a>
              <a href="#servicos">
                <Button variant="secondary">Ver serviços</Button>
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div
              ref={p.ref}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_30px_90px_rgba(0,0,0,.45)]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  transform: `translate3d(0, ${p.offset}px, 0)`,
                  backgroundImage:
                    "linear-gradient(to bottom, rgba(0,0,0,.25), rgba(0,0,0,.65)), url('/assets/about.svg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

              <div className="relative p-7 md:p-9">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--gold))]" />
                  Experiência premium
                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  O lugar onde o cuidado masculino vira ritual.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Ambiente sofisticado, atendimento humano e técnicas que respeitam seu estilo. Aqui,
                  cada detalhe importa.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    { k: 'Cabelo', v: 'Corte e finalização' },
                    { k: 'Barba', v: 'Ritual completo' },
                    { k: 'Premium', v: 'Combos e extras' },
                  ].map((x) => (
                    <div
                      key={x.k}
                      className="rounded-2xl border border-white/10 bg-black/25 px-3 py-4 transition hover:bg-black/35"
                    >
                      <div className="text-sm font-semibold text-[rgb(var(--gold))]">{x.k}</div>
                      <div className="mt-1 text-xs text-white/65">{x.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

