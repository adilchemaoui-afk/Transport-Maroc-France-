import { ArrowRight, Star, Package, Sparkles } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import CountUp from 'react-countup'

interface HeroProps {
  onAccountClick: () => void
}

export default function Hero({ onAccountClick }: HeroProps) {
  const { t, dir } = useI18n()
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden" dir={dir}>
      {/* Background blobs */}
      <div className="blob w-[500px] h-[500px] bg-terracotta/10 -top-20 -right-20" />
      <div className="blob w-[400px] h-[400px] bg-cedar/10 bottom-0 left-0" />
      <div className="blob w-[300px] h-[300px] bg-gold/10 top-1/2 left-1/2" />

      <div className="container-max mx-auto section-padding relative z-10">
        <div ref={ref} className={`grid lg:grid-cols-2 gap-12 lg:gap-10 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="flex flex-col gap-7">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-terracotta/10 text-terracotta px-4 py-2 rounded-full w-fit shadow-sm">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">{t('hero.badge')}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.2rem] font-bold text-foreground leading-[1.08] whitespace-pre-line">
              {t('hero.title')}
            </h1>

            <p className="text-lg text-muted max-w-lg leading-relaxed">{t('hero.subtitle')}</p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#calculator" onClick={(e) => { e.preventDefault(); document.querySelector('#calculator')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary group">
                {t('hero.cta1')}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button onClick={onAccountClick} className="btn-secondary">{t('hero.cta2')}</button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2.5">
                <img src="/avatar-karim.jpg" alt="" className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm" />
                <img src="/avatar-fatima.jpg" alt="" className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm" />
                <img src="/avatar-youssef.jpg" alt="" className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}
                  <span className="text-sm font-bold text-foreground ml-1">4.8/5</span>
                </div>
                <span className="text-xs text-muted">127 avis vérifiés</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-terracotta/10">
              <img src="/hero-v2.jpg" alt="TransMaroc" className="w-full h-auto object-cover" loading="eager" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-xl rounded-2xl shadow-card-hover p-5 animate-float border border-white/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cedar to-cedar-light rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xl font-display font-bold text-foreground"><CountUp end={10000} duration={2} separator=" " suffix="+" /></div>
                  <div className="text-xs text-muted">Colis livrés</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-xl rounded-2xl shadow-card-hover p-5 animate-float border border-white/50" style={{ animationDelay: '1.5s' }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div>
                  <div className="text-xl font-display font-bold text-foreground">4.8/5</div>
                  <div className="text-xs text-muted">Note moyenne</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
