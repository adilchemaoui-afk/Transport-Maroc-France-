import { useState } from 'react'
import { User, Mail, Phone, MapPin, Scale, MessageSquare, CheckCircle, Shield, ArrowRight, Clock } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export default function LeadForm() {
  const { t, dir } = useI18n()
  const { ref, isVisible } = useScrollReveal(0.1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', cityFr: '', cityMa: '', weight: '', message: '' })

  const update = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.name && form.email && form.phone) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setForm({ name: '', email: '', phone: '', cityFr: '', cityMa: '', weight: '', message: '' })
      }, 4000)
    }
  }

  return (
    <section id="leadForm" className="relative py-24 lg:py-32 overflow-hidden" dir={dir}>
      <div className="absolute inset-0 bg-gradient-to-br from-terracotta/90 via-terracotta to-cedar/90" />
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px]" />

      <div className="container-max mx-auto section-padding relative z-10">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left text */}
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full w-fit">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-semibold">Réponse sous 2 heures</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {t('leadForm.title')}
              </h2>
              <p className="text-lg text-white/80 leading-relaxed">
                {t('leadForm.subtitle')}
              </p>
              <div className="flex flex-col gap-4 mt-2">
                {[
                  { icon: Shield, text: 'Devis 100% gratuit et sans engagement' },
                  { icon: CheckCircle, text: 'Conseiller dédié pour les envois réguliers' },
                  { icon: Clock, text: 'Premier envoi : -15% avec le code BIENVENUE' },
                ].map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={i} className="flex items-center gap-3 text-white/90">
                      <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium">{item.text}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Form */}
            <div className="bg-white/10 backdrop-blur-2xl rounded-[2rem] p-6 sm:p-8 border border-white/20 shadow-2xl">
              {submitted ? (
                <div className="flex flex-col items-center py-10 animate-scale-in">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{t('leadForm.success')}</h4>
                  <p className="text-sm text-white/70 text-center">Notre équipe vous contactera très rapidement.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder={t('leadForm.name')} className="w-full bg-white/10 border border-white/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all" />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder={t('leadForm.email')} className="w-full bg-white/10 border border-white/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder={t('leadForm.phone')} className="w-full bg-white/10 border border-white/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all" />
                    </div>
                    <div className="relative">
                      <Scale className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input type="text" value={form.weight} onChange={(e) => update('weight', e.target.value)} placeholder={t('leadForm.weight')} className="w-full bg-white/10 border border-white/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input type="text" value={form.cityFr} onChange={(e) => update('cityFr', e.target.value)} placeholder={t('leadForm.cityFr')} className="w-full bg-white/10 border border-white/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all" />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <input type="text" value={form.cityMa} onChange={(e) => update('cityMa', e.target.value)} placeholder={t('leadForm.cityMa')} className="w-full bg-white/10 border border-white/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all" />
                    </div>
                  </div>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-white/50" />
                    <textarea value={form.message} onChange={(e) => update('message', e.target.value)} placeholder={t('leadForm.message')} rows={3} className="w-full bg-white/10 border border-white/20 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full bg-white text-terracotta font-bold text-base py-4 rounded-2xl hover:bg-white/90 transition-all hover:shadow-lg flex items-center justify-center gap-2 group">
                    {t('leadForm.submit')}<ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                  <p className="text-xs text-white/50 text-center flex items-center justify-center gap-1">
                    <Shield className="w-3 h-3" />{t('leadForm.privacy')}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
