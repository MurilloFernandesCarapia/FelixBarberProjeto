import type { FormEvent } from 'react'
import { useMemo, useState } from 'react'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'
import Button from '../primitives/Button'
import { buildWhatsAppLink, SITE } from '../../siteConfig'

type FormState = {
  name: string
  phone: string
  consent: boolean
  note: string
}

type Errors = Partial<Record<keyof FormState, string>>

function onlyDigits(s: string) {
  return s.replace(/\D+/g, '')
}

function validate(values: FormState): Errors {
  const errors: Errors = {}

  if (values.name.trim().length < 2) errors.name = 'Informe seu nome.'

  const digits = onlyDigits(values.phone)
  if (digits.length < 10) errors.phone = 'Informe um telefone válido (com DDD).'

  if (!values.consent) errors.consent = 'É necessário consentir para prosseguir.'

  return errors
}

type ContactSectionProps = {
  selectedPlan: string | null
  onClearPlan: () => void
}

export default function ContactSection({ selectedPlan, onClearPlan }: ContactSectionProps) {
  const [values, setValues] = useState<FormState>({
    name: '',
    phone: '',
    consent: false,
    note: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const whatsappHref = useMemo(() => {
    const planText = selectedPlan ?? '—'

    const msg = [
      SITE.whatsapp.defaultMessage,
      '',
      `Plano: ${planText}`,
      `Nome: ${values.name || '—'}`,
      `Telefone: ${values.phone || '—'}`,
      values.note.trim() ? `Obs.: ${values.note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    return buildWhatsAppLink(msg)
  }, [selectedPlan, values.name, values.note, values.phone])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate(values)
    setErrors(next)
    setSent(Object.keys(next).length === 0)
  }

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  return (
    <section id="agendar" className="relative py-16 md:py-20">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <SectionHeading
              title="Agende seu horário em poucos cliques"
              subtitle="Escolha o melhor horário pra você. WhatsApp fica como opção secundária para tirar dúvidas."
            />

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm font-semibold">Seleção de plano (opcional)</div>

              {selectedPlan ? (
                <div className="mt-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="text-sm font-semibold text-white">
                    {selectedPlan}
                  </div>
                  <button
                    type="button"
                    onClick={onClearPlan}
                    className="mt-2 text-xs font-semibold text-white/75 underline underline-offset-4 hover:text-white"
                  >
                    Remover seleção
                  </button>
                </div>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Se você escolheu um plano acima, ele aparece aqui. Se não, pode seguir sem plano.
                </p>
              )}

              <div className="mt-5">
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex">
                  <Button variant="secondary">Falar com a equipe no WhatsApp</Button>
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(0,0,0,.35)] md:p-8"
              noValidate
            >
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="font-medium text-white/85">Nome</span>
                  <input
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    className="h-11 rounded-xl border border-white/10 bg-black/30 px-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[rgb(var(--gold))]/50 focus:ring-2 focus:ring-[rgb(var(--gold))]/20"
                    placeholder="Seu nome"
                    autoComplete="name"
                    required
                  />
                  {errors.name ? <span className="text-xs text-red-300">{errors.name}</span> : null}
                </label>

                <label className="grid gap-2 text-sm">
                  <span className="font-medium text-white/85">Telefone</span>
                  <input
                    value={values.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    className="h-11 rounded-xl border border-white/10 bg-black/30 px-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[rgb(var(--gold))]/50 focus:ring-2 focus:ring-[rgb(var(--gold))]/20"
                    placeholder="(11) 99999-9999"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                  />
                  {errors.phone ? <span className="text-xs text-red-300">{errors.phone}</span> : null}
                </label>
              </div>

              <label className="mt-4 grid gap-2 text-sm">
                <span className="font-medium text-white/85">Observação (opcional)</span>
                <textarea
                  value={values.note}
                  onChange={(e) => setField('note', e.target.value)}
                  className="min-h-[88px] rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[rgb(var(--gold))]/50 focus:ring-2 focus:ring-[rgb(var(--gold))]/20"
                  placeholder="Ex.: quero corte + barba, ou tenho preferência de horário."
                />
                {errors.note ? <span className="text-xs text-red-300">{errors.note}</span> : null}
              </label>

              <div className="mt-5">
                <label className="flex items-start gap-3 text-sm text-white/75">
                  <input
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => setField('consent', e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-white/20 bg-black/30 text-[rgb(var(--gold))] focus:ring-[rgb(var(--gold))]/40"
                    required
                  />
                  <span className="leading-relaxed">
                    Eu concordo com a coleta e tratamento de dados pessoais para fins de contato e
                    agendamento, conforme a{' '}
                    <a href="#privacidade" className="text-white underline underline-offset-4 hover:text-white/90">
                      Política de Privacidade
                    </a>
                    .
                  </span>
                </label>
                {errors.consent ? (
                  <div className="mt-2 text-xs text-red-300">{errors.consent}</div>
                ) : null}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit">Agendar Agora</Button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-white/80 hover:text-white"
                >
                  Tirar dúvida no WhatsApp →
                </a>
              </div>

              {sent ? (
                <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                  Agendamento recebido (simulado). Se quiser, conecte este formulário ao seu canal de
                  atendimento (CRM/API) — e use o WhatsApp só como suporte.
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}

