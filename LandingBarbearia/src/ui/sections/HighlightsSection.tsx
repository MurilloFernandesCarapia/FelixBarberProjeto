'use client'

import { useInView } from '../../hooks/useInView'
import Container from '../primitives/Container'
import SectionHeading from '../primitives/SectionHeading'

type Feature = {
  title: string
  description: string
  image: string
}

const features: Feature[] = [
  {
    title: 'Experiência Premium',
    description: 'Ambiente moderno, atendimento personalizado e padrão de qualidade acima da média.',
    image: '/assets/foto4.png', 
  },
  {
    title: 'Agendamento Online Rápido',
    description: 'Escolha seu horário em poucos cliques, sem filas e sem espera.',
    image: '/assets/foto5.png',
  },
  {
    title: 'Fácil de Chegar',
    description: 'Localização privilegiada em São Bernardo do Campo, no Bairro dos Casa, com acesso rápido.',
    image: '/assets/foto6.png',
  },
  {
    title: 'Planos Inteligentes',
    description: 'Mais economia, comodidade e prioridade no atendimento para quem cuida do visual.',
    image: '/assets/foto7.png',
  },
]

export default function DiferenciaisSection(): JSX.Element {
  const { ref, inView } = useInView<HTMLDivElement>({
    rootMargin: '0px 0px -10% 0px',
    once: true
  })

  return (
    <section 
      id="diferenciais" 
      ref={ref} 
      className="relative overflow-hidden py-20 md:py-32"
      style={{ backgroundColor: 'rgb(var(--bg))' }}
    >
      <Container className="relative z-10">
        
        {/* CABEÇALHO COM TÍTULO MAIOR E BOLD */}
        <div className="w-full flex justify-center text-center mb-28 md:mb-44">
          <div className="max-w-5xl px-4"> 
            {/* Injetando classes de escala e peso diretamente no wrapper 
               para forçar o aumento caso o SectionHeading use tags h2/p
            */}
            <div className="[&_h2]:text-4xl md:[&_h2]:text-5xl [&_h2]:font-black [&_h2]:uppercase [&_h2]:tracking-tighter [&_p]:text-xl [&_p]:mt-6 [&_p]:opacity-80">
              <SectionHeading
                title="Por que escolher a Felix Barbershop?"
                subtitle="Uma experiência completa pensada para quem valoriza estilo e atendimento premium."
              />
            </div>
          </div>
        </div>

        {/* LISTA DE DIFERENCIAIS */}
        <div className="flex flex-col gap-32 md:gap-48">
          {features.map((item, index) => {
            const isEven = index % 2 === 0
            const displayNumber = (index + 1).toString().padStart(2, '0')

            return (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center gap-10 md:gap-20 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* LADO DO NÚMERO */}
                <div className="relative w-full md:w-1/2 flex justify-center">
                  <div 
                    className={`
                      relative font-black leading-none select-none text-center
                      text-[150px] md:text-[300px]
                      transition-all duration-1000 ease-out
                      ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-90 translate-y-10'}
                    `}
                    style={{
                      backgroundImage: `url(${item.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      color: 'rgba(255,255,255,0.08)',
                      filter: 'drop-shadow(0px 0px 20px rgba(255,255,255,0.1))'
                    }}
                  >
                    {displayNumber}
                  </div>
                </div>

                {/* LADO DO CONTEÚDO */}
                <div 
                  className={`
                    w-full md:w-1/2 text-center md:text-left
                    transition-all duration-1000 delay-300
                    ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 ' + (isEven ? 'translate-x-12' : '-translate-x-12')}
                  `}
                >
                  <div className="flex items-center gap-4 mb-6 justify-center md:justify-start">
                    <div className="h-[1px] w-12 bg-white/40" />
                    <span className="text-white/40 font-mono tracking-[0.3em] uppercase text-xs">Diferencial {displayNumber}</span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-6 tracking-tighter uppercase italic leading-tight">
                    {item.title}
                  </h3>
                  
                  <p className="text-lg text-white/60 max-w-md mx-auto md:mx-0 leading-relaxed border-l-2 border-white/10 pl-6">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
      
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[rgb(var(--bg))] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[rgb(var(--bg))] to-transparent" />
    </section>
  )
}