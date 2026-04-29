import { Instagram, Facebook, MessageCircle, CreditCard, Shield, Lock, Star, Mail, MapPin, Phone } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

export default function Footer() {
  const { t, dir } = useI18n()

  return (
    <footer id="footer" className="relative bg-foreground text-white pt-20 pb-10" dir={dir}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(198,93,59,0.08),_transparent_50%)] pointer-events-none" />
      <div className="container-max mx-auto section-padding relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-xl flex items-center justify-center shadow-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
              </div>
              <span className="font-display text-xl font-bold">Trans<span className="text-terracotta">Maroc</span></span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-5">{dir === 'rtl' ? 'خدمة توصيل الطرود بالكيلو من فرنسا إلى المغرب. أسعار شفافة وتتبع مضمون.' : 'Service de livraison de colis au kilo depuis la France vers le Maroc. Tarifs transparents et traçabilité garantie.'}</p>
            <div className="flex items-center gap-2 text-xs text-white/40">
              <Star className="w-3 h-3 fill-gold text-gold" />
              <span>4.8/5 · 127 avis vérifiés</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-5">{t('footer.links')}</h4>
            <ul className="space-y-3">
              {[t('footer.cgv'), t('footer.legal'), t('footer.contact'), t('footer.faq'), t('footer.blog')].map((l) => (
                <li key={l}><a href="#" className="text-sm text-white/50 hover:text-terracotta transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-5">{t('footer.payment')}</h4>
            <div className="flex flex-wrap gap-3 mb-5">
              <div className="w-12 h-8 bg-white/10 rounded-lg flex items-center justify-center"><CreditCard className="w-5 h-5 text-white/50" /></div>
              <div className="w-12 h-8 bg-white/10 rounded-lg flex items-center justify-center text-xs text-white/50 font-semibold">PayPal</div>
              <div className="w-12 h-8 bg-white/10 rounded-lg flex items-center justify-center text-xs text-white/50 font-semibold">Virement</div>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/40"><Lock className="w-3 h-3" /><span>{t('footer.secure')}</span></div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-5">{t('footer.follow')}</h4>
            <div className="flex gap-3 mb-5">
              {[{i:Instagram},{i:Facebook},{i:MessageCircle}].map((s,i) => {
                const Icon = s.i
                return <a key={i} href="#" className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-terracotta hover:to-terracotta-dark transition-all"><Icon className="w-5 h-5" /></a>
              })}
            </div>
            <div className="space-y-2 text-xs text-white/40">
              <div className="flex items-center gap-2"><Mail className="w-3 h-3" /><span>contact@transmaroc.fr</span></div>
              <div className="flex items-center gap-2"><Phone className="w-3 h-3" /><span>+33 1 23 45 67 89</span></div>
              <div className="flex items-center gap-2"><MapPin className="w-3 h-3" /><span>Paris, France</span></div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">© 2025 TransMaroc. {dir === 'rtl' ? 'جميع الحقوق محفوظة.' : 'Tous droits réservés.'}</p>
          <div className="flex items-center gap-2 text-xs text-white/30"><Shield className="w-3 h-3" /><span>{t('footer.secure')}</span></div>
        </div>
      </div>
    </footer>
  )
}
