import { useInView } from '../../hooks/useInView'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'


const FEEDBACK_IMAGES = [
  '/feedbacks/F1.png',
  '/feedbacks/F2.png',
  '/feedbacks/F3.png',
  '/feedbacks/F4.png',
  '/feedbacks/F5.png',
  '/feedbacks/F6.png',
  '/feedbacks/F7.png',
  '/feedbacks/F8.png',
  '/feedbacks/F9.png',
  '/feedbacks/F10.png',
  '/feedbacks/F11.png',
  '/feedbacks/F12.png',
  '/feedbacks/F13.png',
  '/feedbacks/F14.png',
  '/feedbacks/F15.png',
  '/feedbacks/F16.png',
  '/feedbacks/F17.png',
  '/feedbacks/F18.png',
  '/feedbacks/F19.png',
  '/feedbacks/F20.png',
]

const CARD_WIDTH = 320
const GAP = 20
const DURATION_ROW1 = 65
const DURATION_ROW2 = 70

const ONE_SET_WIDTH = FEEDBACK_IMAGES.length * (CARD_WIDTH + GAP) - GAP

function MarqueeRow({
  images,
  direction,
  duration,
  className = '',
}: {
  images: string[]
  direction: 'left' | 'right'
  duration: number
  className?: string
}) {
  const duplicated = [...images, ...images]
  const width = duplicated.length * (CARD_WIDTH + GAP) - GAP

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <div
        className="flex w-max gap-5"
        style={{
          width,
          animation: `marquee-${direction} ${duration}s linear infinite`,
        }}
      >
        {duplicated.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="flex shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_20px_60px_rgba(0,0,0,.4)] transition duration-300 hover:scale-[1.02] hover:border-[rgb(var(--gold))]/30 hover:shadow-[0_24px_70px_rgba(0,0,0,.5)]"
            style={{ width: CARD_WIDTH }}
          >
            <img
              src={src}
              alt=""
              className="h-auto w-full object-cover object-top"
              width={CARD_WIDTH}
              height={200}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '0px 0px -10% 0px' })

  return (
    <section
      id="avaliacoes"
      ref={ref}
      className={`relative overflow-hidden py-16 md:py-24 ${inView ? 'opacity-100' : 'opacity-90'}`}
    >
      
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${ONE_SET_WIDTH}px); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-${ONE_SET_WIDTH}px); }
          100% { transform: translateX(0); }
        }
      `}</style>

      <Container className="relative">
        <div className="mb-12 md:mb-14 [&_h2]:uppercase [&_h2]:font-black [&_h2]:tracking-tighter [&_p]:text-xl [&_p]:mt-6 [&_p]:opacity-80 [&_h2]:text-4xl md:[&_h2]:text-5xl">
          <SectionHeading
            title="Clientes que já confiam na Felix"
            subtitle="Avaliações reais do Google e depoimentos de quem já viveu a experiência."
          />
        </div>
      </Container>

      {/* Máscara suave nas laterais para o efeito infinito */}
      <div className="relative">
        <div
          className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[rgb(var(--bg))] to-transparent md:w-32"
          aria-hidden
        />
        <div
          className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[rgb(var(--bg))] to-transparent md:w-32"
          aria-hidden
        />

        {/* Primeira fila: rola para a esquerda */}
        <div className="mb-5 flex">
          <MarqueeRow
            images={FEEDBACK_IMAGES}
            direction="left"
            duration={DURATION_ROW1}
            className="[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
          />
        </div>

        {/* Segunda fila: rola para a direita (sentido oposto) */}
        <div className="flex">
          <MarqueeRow
            images={[...FEEDBACK_IMAGES].reverse()}
            direction="right"
            duration={DURATION_ROW2}
            className="[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
          />
        </div>
      </div>

      {/* Selo + botão Google abaixo dos feedbacks */}
      <Container className="relative mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-5 shadow-[0_20px_60px_rgba(0,0,0,.25)] md:px-8 md:py-6">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <div className="flex items-center gap-2">
              <span className="text-2xl text-[rgb(var(--gold))]" aria-hidden>★</span>
              <span className="text-2xl font-bold text-white">5</span>
              <span className="text-white/70">estrelas no Google</span>
            </div>
            <span className="hidden text-white/30 md:inline">•</span>
            <p className="text-center text-sm text-white/70 sm:text-left">
              Experiência elogiada por quem já passou por aqui.
            </p>
          </div>
          <a
            href="https://www.google.com/search?q=felix+barber&oq=felix&gs_lcrp=EgZjaHJvbWUqDggAEEUYJxg7GIAEGIoFMg4IABBFGCcYOxiABBiKBTIKCAEQLhixAxiABDIGCAIQRRg8MgYIBRBFGDwyBggGEEUYPDIGCAcQRRg80gEIMjIzMWowajeoAgCwAgA&sourceid=chrome&ie=UTF-8&lqi=CgxmZWxpeCBiYXJiZXJInO7M3KK7gIAIWhYQABABGAAYASIMZmVsaXggYmFyYmVykgELYmFyYmVyX3Nob3A#lkt=LocalPoiReviews&rlimm=8582788020169963327&lrd=0x94ce410058be3217:0x771c303b14b5773f,3,,,,"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex w-full justify-center rounded-xl bg-[rgb(var(--gold))] px-6 py-3.5 text-sm font-semibold text-black shadow-[0_18px_60px_rgba(76,166,118,0.28)] transition hover:scale-[1.02] hover:shadow-[0_22px_70px_rgba(76,166,118,0.32)] active:scale-[0.99] sm:w-auto"
          >
            Avaliar a Felix no Google
          </a>
        </div>
      </Container>
    </section>
  )
}
