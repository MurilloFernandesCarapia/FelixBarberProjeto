import { useInView } from '../../hooks/useInView'
import Button from '../primitives/Button'
import Container from '../primitives/Container'
import { buildWhatsAppLink } from '../../siteConfig'

export default function FinalCtaSection() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -10% 0px', threshold: 0.1 })
  const whatsappAgendar = buildWhatsAppLink('Olá! Gostaria de agendar um serviço na Felix Barbershop.')
  const whatsappDuvida = buildWhatsAppLink(
    'Olá! Tenho uma dúvida e gostaria de falar com a equipe da Felix Barbershop.'
  )

  return (
    <section
      id="agendar"
      ref={ref}
      className={`relative py-16 md:py-20 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <Container>
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_90px_rgba(0,0,0,.45)] md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl uppercase font-black tracking-tighter text-4xl text-5xl">
                Seu próximo corte começa agora
              </h2>
              <p className="text-pretty text-sm leading-relaxed text-white/70 md:text-base text-xl mt-6 opacity-80 ">
                Garanta seu horário em poucos cliques ou fale direto com nossa equipe.
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="flex flex-col gap-3">
                <a href={whatsappAgendar} target="_blank" rel="noreferrer noopener" className="inline-flex w-full min-h-[48px] sm:min-h-0">
                  <Button className="w-full min-h-[48px] py-4 text-base sm:min-h-0">
                    Agendar Meu Horário Agora
                  </Button>
                </a>
                <a href={whatsappDuvida} target="_blank" rel="noreferrer noopener" className="inline-flex w-full min-h-[48px] sm:min-h-0">
                  <Button variant="secondary" className="w-full min-h-[48px] py-4 text-base sm:min-h-0">
                    Tirar Dúvida no WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

