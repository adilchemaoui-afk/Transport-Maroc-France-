import { useState } from 'react'
import { Search, Truck, PackageCheck, Plane, MapPin, Home, Clock, CheckCircle2 } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const steps = [
  { key: 'step1', icon: PackageCheck, active: true },
  { key: 'step2', icon: Plane, active: true },
  { key: 'step3', icon: Truck, active: true },
  { key: 'step4', icon: MapPin, active: false },
  { key: 'step5', icon: Home, active: false },
]

export default function Tracking() {
  const { t, dir } = useI18n()
  const { ref, isVisible } = useScrollReveal(0.1)
  const [trackingNumber, setTrackingNumber] = useState('')
  const [searched, setSearched] = useState(false)

  const handleSearch = () => {
    if (trackingNumber.trim().length >= 5) setSearched(true)
  }

  return (
    <section id="tracking" className="relative py-24 lg:py-32 bg-white" dir={dir}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="container-max mx-auto section-padding">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">{t('tracking.title')}</h2>
            <p className="text-lg text-muted max-w-xl mx-auto">{t('tracking.subtitle')}</p>
          </div>

          <div className="max-w-xl mx-auto mb-14">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                <input type="text" value={trackingNumber} onChange={(e) => { setTrackingNumber(e.target.value); setSearched(false) }} onKeyDown={(e) => e.key === 'Enter' && handleSearch()} placeholder={t('tracking.input') + ' (TM-2025-XXXXX)'} className="input-modern pl-14" />
              </div>
              <button onClick={handleSearch} className="btn-primary px-7">{t('tracking.button')}</button>
            </div>
          </div>

          {searched && (
            <div className="max-w-3xl mx-auto animate-slide-up">
              <div className="bg-gradient-to-br from-sand to-white rounded-[2rem] p-6 lg:p-10 border border-border/40 shadow-glass">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/40">
                  <div>
                    <span className="text-sm text-muted">N° de suivi</span>
                    <div className="text-lg font-bold text-foreground">{trackingNumber}</div>
                  </div>
                  <div className="flex items-center gap-2 bg-cedar/10 text-cedar px-5 py-2.5 rounded-full">
                    <Clock className="w-4 h-4" /><span className="text-sm font-bold">En transit</span>
                  </div>
                </div>

                <div className="relative mb-8">
                  <div className="absolute top-[22px] left-[8%] right-[8%] h-1.5 bg-border/50 rounded-full">
                    <div className="h-full bg-gradient-to-r from-cedar via-terracotta to-gold rounded-full" style={{ width: '60%' }} />
                  </div>
                  <div className="grid grid-cols-5 gap-2 relative z-10">
                    {steps.map((step, index) => {
                      const Icon = step.icon
                      const isActive = index < 3
                      const isCurrent = index === 2
                      return (
                        <div key={step.key} className="flex flex-col items-center text-center">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-2 transition-all duration-300 ${isActive ? isCurrent ? 'bg-gradient-to-br from-terracotta to-terracotta-dark text-white shadow-terracotta scale-110' : 'bg-gradient-to-br from-cedar to-cedar-light text-white' : 'bg-border/60 text-muted'}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className={`text-xs font-semibold ${isActive ? 'text-foreground' : 'text-muted'}`}>{t(`tracking.${step.key}`)}</span>
                          {isCurrent && <span className="text-[10px] text-terracotta font-bold mt-1 animate-pulse">Actuel</span>}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl border border-border/30">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="text-sm font-bold text-foreground">Paris, France</div>
                      <div className="text-xs text-muted">Départ: 15 avr. 2025</div>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div className="h-0.5 w-full bg-border/50 relative">
                        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-terracotta/30 to-cedar/30 -translate-y-1/2" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-full flex items-center justify-center shadow-md">
                          <Truck className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                      <span className="text-[10px] text-muted mt-2">~2 jours</span>
                    </div>
                    <div className="flex-1 text-right">
                      <div className="text-sm font-bold text-foreground">Casablanca, Maroc</div>
                      <div className="text-xs text-muted">Arrivée: 22 avr. 2025</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!searched && (
            <div className="max-w-3xl mx-auto grid sm:grid-cols-3 gap-4">
              {[{ icon: CheckCircle2, title: 'Suivi temps réel', desc: 'Chaque étape notifiée' }, { icon: Clock, title: 'Délai garanti', desc: 'Remboursement si retard' }, { icon: MapPin, title: 'Porte-à-porte', desc: 'Jusqu\'au domicile' }].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex items-center gap-4 p-5 bg-gradient-to-br from-sand to-white rounded-2xl border border-border/30 shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-terracotta/10 to-terracotta/5 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-terracotta" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{item.title}</div>
                      <div className="text-xs text-muted">{item.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
