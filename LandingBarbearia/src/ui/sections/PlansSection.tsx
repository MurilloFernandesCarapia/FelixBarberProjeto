import { useState } from 'react'
import { useInView } from '../../hooks/useInView'
import Button from '../primitives/Button'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'
import { buildWhatsAppLink } from '../../siteConfig'

export type PlanTier = 'bronze' | 'prata' | 'ouro'

type SinglePlan = {
  tier: PlanTier
  title: string
  price: string
  period: string
  professionals: string
  extra?: string
}

type PlanCategory = {
  id: string
  title: string
  subtitle: string
  plans: [SinglePlan, SinglePlan, SinglePlan]
}

const PLAN_CATEGORIES: PlanCategory[] = [
  {
    id: 'cabelo',
    title: 'Corte Elite',
    subtitle: 'Cabelo',
    plans: [
      {
        tier: 'bronze',
        title: 'Bronze',
        price: 'R$74,90',
        period: 'Seg–Qua',
        professionals: 'Marina e Gustavo',
      },
      {
        tier: 'prata',
        title: 'Prata',
        price: 'R$99,90',
        period: 'Todos os dias',
        professionals: 'Toda a equipe',
      },
      {
        tier: 'ouro',
        title: 'Ouro',
        price: 'R$150,00',
        period: 'Horário fixo · Todos os dias',
        professionals: 'Toda a equipe',
        extra: 'Inclui sobrancelha',
      },
    ],
  },
  {
    id: 'barba',
    title: 'Plano Lâmina',
    subtitle: 'Barba',
    plans: [
      {
        tier: 'bronze',
        title: 'Bronze',
        price: 'R$74,90',
        period: 'Seg–Qua',
        professionals: 'Marina e Gustavo',
      },
      {
        tier: 'prata',
        title: 'Prata',
        price: 'R$109,90',
        period: 'Todos os dias',
        professionals: 'Toda a equipe',
      },
      {
        tier: 'ouro',
        title: 'Ouro',
        price: 'R$119,90',
        period: 'Horário fixo · Todos os dias',
        professionals: 'Toda a equipe',
        extra: 'Inclui sobrancelha',
      },
    ],
  },
  {
    id: 'cabeloebarba',
    title: 'Estilo Fixo',
    subtitle: 'Cabelo e Barba',
    plans: [
      {
        tier: 'bronze',
        title: 'Bronze',
        price: 'R$119,90',
        period: 'Seg–Qua',
        professionals: 'Marina e Gustavo',
      },
      {
        tier: 'prata',
        title: 'Prata',
        price: 'R$154,90',
        period: 'Todos os dias',
        professionals: 'Toda a equipe',
      },
      {
        tier: 'ouro',
        title: 'Ouro',
        price: 'R$249,90',
        period: 'Horário fixo · Todos os dias',
        professionals: 'Toda a equipe',
        extra: 'Inclui sobrancelha',
      },
    ],
  },
]

const tierStyles: Record<PlanTier, { border: string; bg: string; accent: string }> = {
  bronze: {
    border: 'border-amber-700/50',
    bg: 'bg-amber-950/30',
    accent: 'text-amber-400',
  },
  prata: {
    border: 'border-slate-500/50',
    bg: 'bg-slate-800/25',
    accent: 'text-slate-300',
  },
  ouro: {
    border: 'border-[rgb(var(--gold))]/50',
    bg: 'bg-[rgb(var(--gold))]/10',
    accent: 'text-[rgb(var(--gold))]',
  },
}


function PlanCard({
  plan,
  whatsappMessage,
}: {
  categoryLabel: string
  plan: SinglePlan
  whatsappMessage: string
}) {
  const style = tierStyles[plan.tier]

  return (
    <article
      className={`rounded-2xl border ${style.border} ${style.bg} p-6 shadow-[0_20px_60px_rgba(0,0,0,.3)] transition hover:bg-white/5`}
    >
      <div className={`text-xs font-bold tracking-wider uppercase ${style.accent}`}>
        {plan.title}
      </div>
      <div className="mt-2 text-2xl font-semibold text-white">{plan.price}</div>
      <div className="mt-1 text-sm text-white/60">/mês</div>

      <div className="mt-5 space-y-3 text-sm text-white/85">
        <div className="flex items-center gap-2">
          <span className="text-white/50" aria-hidden>📅</span>
          <span>{plan.period}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/50" aria-hidden>👤</span>
          <span>{plan.professionals}</span>
        </div>
        {plan.extra ? (
          <div className="flex items-center gap-2 text-[rgb(var(--gold))]">
            <span aria-hidden>✓</span>
            <span>{plan.extra}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-6">
        <a
          href={buildWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex w-full"
          aria-label={`Agendar com plano ${plan.title}`}
        >
          <Button className="w-full">Agendar com esse plano</Button>
        </a>
      </div>
    </article>
  )
}

export default function PlansSection() {
  const [tabIndex, setTabIndex] = useState(0)
  const { ref: sectionRef, inView } = useInView<HTMLElement>({
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.08,
  })
  const category = PLAN_CATEGORIES[tabIndex]
  const totalTabs = PLAN_CATEGORIES.length
  const categoryLabel = `${category.title} ${category.subtitle}`

  const goPrev = () => setTabIndex((i) => (i - 1 + totalTabs) % totalTabs)
  const goNext = () => setTabIndex((i) => (i + 1) % totalTabs)

  const reveal = `transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`

  return (
    <section id="planos" ref={sectionRef} className="relative py-16 md:py-20 overflow-hidden">
      {/* Background: logo grande e embaçado */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <img
          src="/assets/Logo.png"
          alt=""
          className="max-w-[min(70vw,480px)] scale-125 select-none opacity-[0.08] blur-[3px]"
          width={480}
          height={480}
        />
      </div>

      <Container className="relative [&_h2]:uppercase [&_h2]:font-black [&_h2]:tracking-tighter [&_p]:text-xl [&_p]:mt-6 [&_p]:opacity-80 [&_h2]:text-4xl md:[&_h2]:text-5xl">
        <div className={reveal} style={{ transitionDelay: '0ms' }}>
          <SectionHeading
            title="Conheça nossos planos"
            subtitle="Planos que facilitam a sua rotina. Escolha a categoria e o plano que combina com você."
          />
        </div>

        {/* Abas + setas */}
        <div className={`mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between ${reveal}`} style={{ transitionDelay: '100ms' }}>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Sessão anterior de planos"
            >
              <span className="text-lg" aria-hidden>←</span>
            </button>

            <div className="flex gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
              {PLAN_CATEGORIES.map((cat, i) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setTabIndex(i)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    i === tabIndex
                      ? 'bg-[rgb(var(--gold))] text-black'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                  aria-label={`Ver planos ${cat.title} ${cat.subtitle}`}
                  aria-current={i === tabIndex ? 'true' : undefined}
                >
                  {cat.subtitle}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Próxima sessão de planos"
            >
              <span className="text-lg" aria-hidden>→</span>
            </button>
          </div>

          <div className="text-sm text-white/60">
            {tabIndex + 1}/{totalTabs} — {category.title} {category.subtitle}
          </div>
        </div>

        {/* 3 planos lado a lado */}
        <div className={`mt-8 grid gap-4 md:grid-cols-3 ${reveal}`} style={{ transitionDelay: '200ms' }}>
          {category.plans.map((plan) => (
            <PlanCard
              key={plan.tier}
              categoryLabel={categoryLabel}
              plan={plan}
              whatsappMessage={`Olá! Gostaria de agendar o plano ${categoryLabel} - ${plan.title} na Felix Barbershop.`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
