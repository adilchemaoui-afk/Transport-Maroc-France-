import { useI18n } from '@/lib/i18n'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const steps = [
  { key: 'step1', img: '/step-v2-1.jpg' },
  { key: 'step2', img: '/step-v2-2.jpg' },
  { key: 'step3', img: '/step-v2-3.jpg' },
  { key: 'step4', img: '/step-v2-4.jpg' },
]

export default function HowItWorks() {
  const { t, dir } = useI18n()
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden" dir={dir}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute -top-40 -right-40 w-[400px] h-[400px] bg-terracotta/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-cedar/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-max mx-auto section-padding relative z-10">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">{t('howItWorks.title')}</h2>
            <p className="text-lg text-muted max-w-xl mx-auto">{t('howItWorks.subtitle')}</p>
          </div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute top-[70px] left-[14%] right-[14%] h-0.5 bg-border/50">
                <div className="h-full bg-gradient-to-r from-terracotta via-cedar to-gold rounded-full transition-all duration-[1500ms]" style={{ width: isVisible ? '100%' : '0%' }} />
              </div>
              <div className="grid grid-cols-4 gap-10">
                {steps.map((step, index) => (
                  <div key={step.key} className={`flex flex-col items-center text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 200}ms` }}>
                    <div className="relative mb-8">
                      <div className="w-[140px] h-[140px] rounded-3xl overflow-hidden shadow-card-hover mb-5 transition-transform duration-500 hover:scale-105 border border-border/30">
                        <img src={step.img} alt={t(`howItWorks.${step.key}.title`)} className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-11 h-11 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-terracotta/30">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2 mt-5">{t(`howItWorks.${step.key}.title`)}</h3>
                    <p className="text-sm text-muted leading-relaxed max-w-[220px]">{t(`howItWorks.${step.key}.desc`)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden">
            <div className="relative pl-10">
              <div className="absolute left-[21px] top-0 bottom-0 w-0.5 bg-border/50">
                <div className="w-full bg-gradient-to-b from-terracotta via-cedar to-gold transition-all duration-[1500ms]" style={{ height: isVisible ? '100%' : '0%' }} />
              </div>
              <div className="flex flex-col gap-10">
                {steps.map((step, index) => (
                  <div key={step.key} className={`relative flex gap-5 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: `${index * 200}ms` }}>
                    <div className="absolute left-[-34px] w-11 h-11 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-10">
                      {index + 1}
                    </div>
                    <div className="flex-1 bg-gradient-to-br from-white to-sand rounded-3xl p-5 shadow-card border border-border/30">
                      <div className="w-full h-36 rounded-2xl overflow-hidden mb-4">
                        <img src={step.img} alt={t(`howItWorks.${step.key}.title`)} className="w-full h-full object-cover" />
                      </div>
                      <h3 className="font-semibold text-base text-foreground mb-1">{t(`howItWorks.${step.key}.title`)}</h3>
                      <p className="text-sm text-muted leading-relaxed">{t(`howItWorks.${step.key}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
