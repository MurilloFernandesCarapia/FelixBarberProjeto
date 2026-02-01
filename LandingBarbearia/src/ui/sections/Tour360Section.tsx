import { useInView } from '../../hooks/useInView'
import Button from '../primitives/Button'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'
import { SITE } from '../../siteConfig'

export default function Tour360Section() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -10% 0px', threshold: 0.1 })
  const hasEmbed = Boolean(SITE.tour360.embedUrl && SITE.tour360.embedUrl.trim().length > 0)

  return (
    <section
      id="tour"
      ref={ref}
      className={`relative py-16 md:py-20 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <Container className="relative pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          
          {/* COLUNA ESQUERDA — TEXTO + BOTÕES */}
          <div className="md:col-span-6 flex flex-col gap-8 order-2 md:order-1 [&_h2]:uppercase [&_h2]:font-black [&_h2]:tracking-tighter [&_p]:text-xl [&_p]:mt-6 [&_p]:opacity-80 [&_h2]:text-4xl md:[&_h2]:text-5xl ">
            <SectionHeading
              title="Como chegar"
              subtitle="A Felix Barbershop está localizada na Rua. Felipe Berardi, 86 - Bairro dos Casa, São Bernardo do Campo, oferecendo atendimento profissional, ambiente confortável e serviços de alta qualidade para quem busca uma barbearia moderna e bem avaliada na região. Contamos com agendamento online rápido, planos de assinatura acessíveis e um tour 360° exclusivo para você conhecer nosso espaço antes mesmo de chegar.

              Se você procura uma barbearia próxima de você, com estrutura premium e atendimento diferenciado, a Felix Barbershop é o lugar certo."
            />

            <div className="mt-4 flex flex-col gap-3">
              <a href="#agendar">
                <Button className="px-8 py-4 text-base md:px-10 md:py-5 md:text-lg">
                  Agendar Meu Horário
                </Button>
              </a>

              <a
                href="https://www.google.com/maps/dir/-23.594517,-46.5493698/Felix+Barbershop+%7C+A+Sua+%C3%9Altima+Barbearia,+R.+Felipe+Berardi,+86+-+Bairro+dos+Casa,+S%C3%A3o+Bernardo+do+Campo+-+SP,+09812-190/@-23.6245262,-46.6560042,35396m/data=!3m1!1e3!4m9!4m8!1m1!4e1!1m5!1m1!1s0x94ce410058be3217:0x771c303b14b5773f!2m2!1d-46.5652541!2d-23.7277546"
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="secondary" className="px-14">
                  Marcar Localização
                </Button>
              </a>
            </div>
          </div>

          {/* COLUNA DIREITA — TOUR 360 mais pra baixo, entre texto e botões */}
          <div className="md:col-span-6 order-1 md:order-2 md:mt-20 flex items-center">
            <div className="w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_30px_90px_rgba(0,0,0,.35)]">
              <div className="aspect-video w-full">
                {hasEmbed ? (
                  <iframe
                    title="Tour 360 - Felix Barbershop"
                    src={SITE.tour360.embedUrl}
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    allow="xr-spatial-tracking; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center p-8 text-center">
                    <div>
                      <div className="text-sm font-semibold">
                        Tour 360° em breve
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        Estamos preparando uma experiência completa para você conhecer a barbearia por dentro.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  )
}

