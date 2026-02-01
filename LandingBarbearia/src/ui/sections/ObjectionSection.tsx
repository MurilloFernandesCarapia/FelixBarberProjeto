import { useInView } from '../../hooks/useInView'
import Button from '../primitives/Button'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'
import { buildWhatsAppLink } from '../../siteConfig'

export default function ObjectionSection() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -10% 0px', threshold: 0.1 })
  const whatsappHref = buildWhatsAppLink(
    'Olá! Tenho algumas dúvidas e gostaria de falar com a equipe da Felix Barbershop antes de agendar.'
  )

  return (
    <section
      id="duvidas"
      ref={ref}
      className={`relative py-16 md:py-20 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6 [&_h2]:uppercase [&_h2]:font-black [&_h2]:tracking-tighter [&_p]:text-xl [&_p]:mt-6 [&_p]:opacity-80 [&_h2]:text-4xl md:[&_h2]:text-5xl">
            <SectionHeading
              title="Ainda em dúvida?"
              subtitle="Você agenda rápido, sem compromisso e escolhe o melhor horário pra você."
            />

            <ul className="mt-6 grid gap-3 text-sm text-white/75">
              {['Sem burocracia', 'Atendimento profissional', 'Ambiente confortável'].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[rgb(var(--gold))]" />
                  <span className="leading-relaxed">{x}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a href={whatsappHref} target="_blank" rel="noreferrer noopener" className="inline-flex w-full min-h-[48px] sm:w-auto sm:min-h-0">
                <Button className="w-full min-h-[48px] sm:w-auto sm:min-h-0">Falar no WhatsApp para tirar dúvida</Button>
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_30px_90px_rgba(0,0,0,.35)]">
              <div className="text-sm font-semibold">Dica</div>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Se preferir, você pode só reservar e decidir o serviço no dia. O foco é facilitar seu
                horário e manter a qualidade.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

