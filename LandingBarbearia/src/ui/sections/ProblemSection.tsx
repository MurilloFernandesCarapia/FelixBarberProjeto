import { useInView } from '../../hooks/useInView'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'

export default function ProblemSection() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -10% 0px', threshold: 0.1 })

  return (
    <section
      id="problema"
      ref={ref}
      className={`relative py-16 md:py-20 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <SectionHeading
              title="Chega de perder tempo em barbearia comum."
              subtitle="Na Felix Barbershop você encontra organização, conforto e um padrão de atendimento acima da média."
            />
          </div>

          <div className="md:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-[0_30px_90px_rgba(0,0,0,.35)]">
              <ul className="grid gap-3 text-sm text-white/75">
                {[
                  'Atendimento ágil',
                  'Ambiente confortável',
                  'Profissionais qualificados',
                  'Agendamento fácil',
                ].map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[rgb(var(--gold))]" />
                    <span className="leading-relaxed">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

