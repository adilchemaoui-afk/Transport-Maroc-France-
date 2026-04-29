import { Package, Sofa, FileText, KeyRound, Smartphone, UtensilsCrossed, Shield, Clock } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const packages = [
  { key: 'simple', icon: Package, bg: 'bg-terracotta/10', text: 'text-terracotta' },
  { key: 'bulky', icon: Sofa, bg: 'bg-cedar/10', text: 'text-cedar' },
  { key: 'letters', icon: FileText, bg: 'bg-majorelle/10', text: 'text-majorelle' },
  { key: 'keys', icon: KeyRound, bg: 'bg-gold/10', text: 'text-gold-dark' },
  { key: 'electronics', icon: Smartphone, bg: 'bg-terracotta/10', text: 'text-terracotta' },
  { key: 'food', icon: UtensilsCrossed, bg: 'bg-cedar/10', text: 'text-cedar' },
]

export default function PackageTypes() {
  const { t, dir } = useI18n()
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <section id="packages" className="relative py-24 lg:py-32" dir={dir}>
      <div className="container-max mx-auto section-padding">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">{t('packages.title')}</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">{t('packages.subtitle')}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon
              return (
                <div key={pkg.key} className="card-solid group cursor-default" style={{ transitionDelay: `${index * 80}ms` }}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${pkg.bg} rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-sm`}>
                      <Icon className={`w-6 h-6 ${pkg.text}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-1">{t(`packages.${pkg.key}.title`)}</h3>
                      <p className="text-sm text-muted mb-3 leading-relaxed">{t(`packages.${pkg.key}.desc`)}</p>
                      <div className="flex items-center gap-2 text-xs font-semibold text-foreground/60 bg-sand/60 px-3 py-1.5 rounded-xl w-fit">
                        <Clock className="w-3 h-3" />{t(`packages.${pkg.key}.weight`)}
                      </div>
                      {pkg.key !== 'simple' && (
                        <div className="flex items-center gap-1.5 mt-3 text-xs text-cedar">
                          <Shield className="w-3.5 h-3.5" /><span>{t(`packages.${pkg.key}.note`)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
