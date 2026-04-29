import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const testimonials = [
  { name: 'Karim B.', location: 'Paris → Casablanca', avatar: '/avatar-karim.jpg', textKey: 'testimonials.karim', rating: 5 },
  { name: 'Fatima Z.', location: 'Lyon → Marrakech', avatar: '/avatar-fatima.jpg', textKey: 'testimonials.fatima', rating: 5 },
  { name: 'Youssef A.', location: 'Marseille → Tanger', avatar: '/avatar-youssef.jpg', textKey: 'testimonials.youssef', rating: 5 },
]

export default function Testimonials() {
  const { t, dir } = useI18n()
  const { ref, isVisible } = useScrollReveal(0.1)
  const [activeIndex, setActiveIndex] = useState(0)

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="relative py-24 lg:py-32" dir={dir}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-terracotta/3 to-transparent pointer-events-none" />
      <div className="container-max mx-auto section-padding relative z-10">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">{t('testimonials.title')}</h2>
            <p className="text-lg text-muted max-w-xl mx-auto">{t('testimonials.subtitle')}</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-glass border border-white/50 p-8 lg:p-14">
              <Quote className="absolute top-8 left-8 w-12 h-12 text-terracotta/10" />

              <div className="flex flex-col items-center text-center">
                <div className="relative mb-8">
                  <img src={testimonials[activeIndex].avatar} alt={testimonials[activeIndex].name} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg" />
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-full flex items-center justify-center shadow-md">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < testimonials[activeIndex].rating ? 'fill-gold text-gold' : 'text-gray-200'}`} />
                  ))}
                </div>

                <blockquote className="text-xl lg:text-2xl text-foreground leading-relaxed mb-8 max-w-2xl font-display font-medium">
                  "{t(testimonials[activeIndex].textKey)}"
                </blockquote>

                <div className="flex flex-col items-center">
                  <span className="font-semibold text-foreground text-lg">{testimonials[activeIndex].name}</span>
                  <span className="text-sm text-muted">{testimonials[activeIndex].location}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mt-10">
                <button onClick={prev} className="w-12 h-12 rounded-full border border-border/60 flex items-center justify-center hover:bg-sand-dark transition-all hover:scale-105">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  {testimonials.map((_, i) => (
                    <button key={i} onClick={() => setActiveIndex(i)} className={`h-2.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-10 bg-gradient-to-r from-terracotta to-terracotta-dark' : 'w-2.5 bg-border'}`} />
                  ))}
                </div>
                <button onClick={next} className="w-12 h-12 rounded-full border border-border/60 flex items-center justify-center hover:bg-sand-dark transition-all hover:scale-105">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
