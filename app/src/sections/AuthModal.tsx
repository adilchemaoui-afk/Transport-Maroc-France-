import { useState } from 'react'
import { X, User, Mail, Phone, MapPin, Lock, Eye, EyeOff, ChevronRight, CheckCircle, Building2, UserCircle } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { t, dir } = useI18n()
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', addressFr: '', addressMa: '', accountType: 'individual',
    password: '', confirmPassword: '', acceptTerms: false,
  })
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const update = (field: string, value: string | boolean) => setFormData((p) => ({ ...p, [field]: value }))

  const handleNext = () => { if (step === 1 && formData.name && formData.email && formData.phone) setStep(2) }

  const handleSubmit = () => {
    if (formData.password && formData.password === formData.confirmPassword && formData.acceptTerms) {
      setSubmitted(true)
      setTimeout(() => { setSubmitted(false); setStep(1); setFormData({ name: '', email: '', phone: '', addressFr: '', addressMa: '', accountType: 'individual', password: '', confirmPassword: '', acceptTerms: false }); onClose() }, 2000)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" dir={dir}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in border border-border/30">
        <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-border/40 flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-foreground">{t('auth.register')}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${step === 1 ? 'bg-gradient-to-r from-terracotta to-terracotta-dark text-white' : 'bg-sand text-muted'}`}>{t('auth.step1')}</span>
              <ChevronRight className="w-3 h-3 text-muted" />
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${step === 2 ? 'bg-gradient-to-r from-terracotta to-terracotta-dark text-white' : 'bg-sand text-muted'}`}>{t('auth.step2')}</span>
            </div>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full hover:bg-sand flex items-center justify-center transition-colors"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="flex flex-col items-center py-8 animate-scale-in">
              <div className="w-16 h-16 bg-cedar/10 rounded-full flex items-center justify-center mb-4"><CheckCircle className="w-8 h-8 text-cedar" /></div>
              <h4 className="text-xl font-bold text-foreground mb-2">Compte créé !</h4>
              <p className="text-sm text-muted text-center">Vous allez recevoir un email de confirmation.</p>
            </div>
          ) : step === 1 ? (
            <div className="flex flex-col gap-4 animate-fade-in">
              {[{l:t('auth.name'),i:User,k:'name',p:'Jean Dupont'},{l:t('auth.email'),i:Mail,k:'email',p:'jean@email.com',t:'email'},{l:t('auth.phone'),i:Phone,k:'phone',p:'+33 6 12 34 56 78',t:'tel'},{l:t('auth.addressFr'),i:MapPin,k:'addressFr',p:'12 Rue de Paris, 75001'},{l:t('auth.addressMa'),i:MapPin,k:'addressMa',p:'15 Rue Hassan II, Casablanca'}].map((field) => {
                const Icon = field.i
                return (
                  <div key={field.k}>
                    <label className="block text-sm font-semibold text-foreground mb-2"><Icon className="w-4 h-4 inline mr-1.5 text-terracotta" />{field.l}</label>
                    <input type={field.t || 'text'} value={formData[field.k as keyof typeof formData] as string} onChange={(e) => update(field.k, e.target.value)} placeholder={field.p} className="input-modern" />
                  </div>
                )
              })}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t('auth.accountType')}</label>
                <div className="grid grid-cols-2 gap-3">
                  {[{k:'individual',i:UserCircle,l:t('auth.individual')},{k:'merchant',i:Building2,l:t('auth.merchant')}].map((type) => {
                    const Icon = type.i
                    return (
                      <button key={type.k} onClick={() => update('accountType', type.k)} className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${formData.accountType === type.k ? 'border-terracotta bg-terracotta/5 text-terracotta' : 'border-border/60 hover:border-terracotta/30'}`}>
                        <Icon className="w-5 h-5" /><span className="text-sm font-semibold">{type.l}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <button onClick={handleNext} disabled={!formData.name || !formData.email || !formData.phone} className="btn-primary w-full mt-2 disabled:opacity-50">{t('auth.next')}<ChevronRight className="w-4 h-4" /></button>
            </div>
          ) : (
            <div className="flex flex-col gap-4 animate-fade-in">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2"><Lock className="w-4 h-4 inline mr-1.5 text-terracotta" />{t('auth.password')}</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} value={formData.password} onChange={(e) => update('password', e.target.value)} placeholder="••••••••" className="input-modern pr-12" />
                  <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground">{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2"><Lock className="w-4 h-4 inline mr-1.5 text-terracotta" />{t('auth.confirmPassword')}</label>
                <input type="password" value={formData.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} placeholder="••••••••" className="input-modern" />
                {formData.confirmPassword && formData.password !== formData.confirmPassword && <p className="text-xs text-red-500 mt-1">Les mots de passe ne correspondent pas</p>}
              </div>
              <div className="flex items-start gap-3 p-4 bg-sand rounded-xl">
                <input type="checkbox" id="terms" checked={formData.acceptTerms} onChange={(e) => update('acceptTerms', e.target.checked)} className="mt-0.5 w-4 h-4 rounded border-border text-terracotta focus:ring-terracotta" />
                <label htmlFor="terms" className="text-sm text-muted cursor-pointer">{t('auth.acceptTerms')}</label>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-secondary flex-1">{t('auth.back')}</button>
                <button onClick={handleSubmit} disabled={!formData.password || formData.password !== formData.confirmPassword || !formData.acceptTerms} className="btn-primary flex-1 disabled:opacity-50">{t('auth.submit')}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
