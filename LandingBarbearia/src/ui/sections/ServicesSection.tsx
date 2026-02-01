import { useInView } from '../../hooks/useInView'
import { useTilt } from '../../hooks/useTilt'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'

type Service = {
  title: string
  price: string
  description: string
  badge?: string
  icon: string
}

const services: Service[] = [
  {
    title: 'Corte Masculino',
    price: 'R$ 60',
    description: 'Corte com diagnóstico, acabamento e finalização profissional.',
    icon: '✂️',
  },
  {
    title: 'Barba Perfeita',
    price: 'R$ 50',
    description: 'Navalha, toalha quente e finalização para um visual alinhado.',
    icon: '🪒',
  },
  {
    title: 'Combo Completo',
    price: 'R$ 95',
    description: 'Corte + barba + acabamento — o clássico que sempre funciona.',
    badge: 'Mais pedido',
    icon: '💈',
  },
  {
    title: 'Premium Experience',
    price: 'R$ 140',
    description: 'Ritual completo com hidratação, massagem e atenção aos detalhes.',
    badge: 'Premium',
    icon: '⭐',
  },
]

function ServiceCard({ item, delayMs }: { item: Service; delayMs: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '0px 0px -12% 0px' })
  const tilt = useTilt({ maxDeg: 6, scale: 1.015 })

  return (
    <article
      ref={(node) => {
        ;(ref as any).current = node
        ;(tilt.ref as any).current = node
      }}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className={[
        'relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6',
        'shadow-[0_30px_90px_rgba(0,0,0,.35)] transition',
        'hover:-translate-y-1 hover:bg-white/10',
        'transform-gpu [transform:perspective(900px)_rotateX(var(--tilt-rx,0deg))_rotateY(var(--tilt-ry,0deg))_scale(var(--tilt-scale,1))]',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
      ].join(' ')}
      style={{ transitionDelay: `${delayMs}ms`, transitionDuration: '700ms' }}
    >
      <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[rgb(var(--gold))]/12 blur-2xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-black/30 text-lg">
              {item.icon}
            </div>
            <div>
              <h3 className="text-base font-semibold">{item.title}</h3>
              {item.badge ? (
                <div className="mt-1 inline-flex items-center rounded-full border border-white/10 bg-black/30 px-2 py-0.5 text-[11px] font-medium text-white/70">
                  {item.badge}
                </div>
              ) : null}
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{item.description}</p>
        </div>

        <div className="shrink-0 text-right">
          <div className="text-sm font-semibold text-[rgb(var(--gold))]">{item.price}</div>
          <div className="mt-1 text-[11px] text-white/60">por sessão</div>
        </div>
      </div>

      <div className="mt-6">
        <a
          href="#contato"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-white"
        >
          Agendar este serviço <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}

export default function ServicesSection() {
  return (
    <section id="servicos" className="relative py-16 md:py-20">
      <Container>
        <SectionHeading
          title="Opções pensadas para cada fase do seu estilo"
          subtitle="Escolha o serviço ideal e garanta um atendimento premium. Preços demonstrativos — ajuste conforme sua barbearia."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((item, i) => (
            <ServiceCard key={item.title} item={item} delayMs={i * 100} />
          ))}
        </div>
      </Container>
    </section>
  )
}

