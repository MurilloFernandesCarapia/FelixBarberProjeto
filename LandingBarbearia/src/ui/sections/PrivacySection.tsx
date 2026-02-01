import { useInView } from '../../hooks/useInView'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'

export default function PrivacySection() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: '0px 0px -10% 0px', threshold: 0.1 })

  return (
    <section
      id="privacidade"
      ref={ref}
      className={`relative py-16 md:py-20 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 [&_h2]:uppercase [&_h2]:font-black [&_h2]:tracking-tighter [&_p]:text-xl [&_p]:mt-6 [&_p]:opacity-80 [&_h2]:text-4xl md:[&_h2]:text-5xl">
            <SectionHeading
              title="Política de Privacidade"
              subtitle="Transparência total sobre dados e cookies — simples, direta e focada no que importa."
            />

            <p className="mt-6 text-sm leading-relaxed text-white/70">
              Ao enviar o formulário, você concorda com o tratamento dos seus dados para fins de
              contato e agendamento. Você pode solicitar acesso, correção ou exclusão quando
              aplicável.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-4">
              {[
                {
                  t: '1) Quais dados coletamos',
                  d: 'Nome, telefone e e-mail (quando você preenche o formulário). Podemos usar cookies essenciais e, quando aplicável, cookies de melhoria conforme consentimento.',
                },
                {
                  t: '2) Para que usamos',
                  d: 'Responder sua solicitação, confirmar horários e melhorar sua experiência no site.',
                },
                {
                  t: '3) Tempo de armazenamento',
                  d: 'Mantemos os dados apenas pelo tempo necessário para cumprir as finalidades informadas e/ou por obrigações legais. Quando possível, eliminamos ou anonimizamos.',
                },
                {
                  t: '4) Seus direitos',
                  d: 'Você pode solicitar acesso, correção, portabilidade, anonimização/bloqueio/eliminação (quando aplicável) e revogar consentimento.',
                },
                {
                  t: '5) Cookies e consentimento',
                  d: 'Você escolhe aceitar ou recusar no banner. Mesmo recusando, cookies essenciais podem ser usados para funcionamento básico.',
                },
              ].map((x) => (
                <article
                  key={x.t}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                >
                  <h3 className="text-sm font-semibold">{x.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{x.d}</p>
                </article>
              ))}

              <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-sm font-semibold">Contato (privacidade)</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Para solicitações relacionadas à LGPD, fale com a barbearia pelos canais de
                  atendimento informados (telefone/e-mail) e indique que é uma solicitação de
                  privacidade.
                </p>
              </article>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

