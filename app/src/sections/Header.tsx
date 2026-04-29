import { useState } from 'react'
import { Menu, X, Globe, Package, Star } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { useHeaderScroll } from '@/hooks/useScrollReveal'

interface HeaderProps {
  onAccountClick: () => void
}

export default function Header({ onAccountClick }: HeaderProps) {
  const { t, lang, setLang, dir } = useI18n()
  const scrolled = useHeaderScroll()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { key: 'nav.home', href: '#hero' },
    { key: 'nav.rates', href: '#calculator' },
    { key: 'nav.packages', href: '#packages' },
    { key: 'nav.tracking', href: '#tracking' },
    { key: 'nav.contact', href: '#leadForm' },
  ]

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'glass-header py-3' : 'bg-transparent py-5'
    }`} dir={dir}>
      <div className="container-max mx-auto section-padding">
        <div className="flex items-center justify-between">
          <a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('#hero') }} className="flex items-center gap-2.5 group">
            <div className="relative w-10 h-10 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-terracotta">
              <Package className="w-5 h-5 text-white" />
              <Star className="w-2.5 h-2.5 text-gold absolute -top-0.5 -right-0.5 fill-gold" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold leading-tight">
                Trans<span className="text-terracotta">Maroc</span>
              </span>
              <span className="text-[0.6rem] text-muted uppercase tracking-[0.15em] font-medium">
                {lang === 'fr' ? 'France — Maroc' : 'فرنسا — المغرب'}
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a key={item.key} href={item.href} onClick={(e) => { e.preventDefault(); scrollTo(item.href) }}
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-terracotta hover:bg-terracotta/5 rounded-xl transition-all duration-200"
              >{t(item.key)}</a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted hover:text-terracotta rounded-xl hover:bg-terracotta/5 transition-all">
              <Globe className="w-4 h-4" /><span>{lang === 'fr' ? 'FR' : 'AR'}</span>
            </button>
            <button onClick={onAccountClick} className="btn-ghost">{t('nav.account')}</button>
            <button onClick={() => scrollTo('#leadForm')} className="btn-primary">{t('nav.estimate')}</button>
          </div>

          <button className="lg:hidden p-2 rounded-xl hover:bg-white/60 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-border/50 shadow-lg">
          <div className="container-max mx-auto section-padding py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <a key={item.key} href={item.href} onClick={(e) => { e.preventDefault(); scrollTo(item.href) }}
                className="px-4 py-3 text-base font-medium text-foreground/80 hover:text-terracotta hover:bg-terracotta/5 rounded-xl transition-all">{t(item.key)}</a>
            ))}
            <hr className="my-2 border-border/50" />
            <button onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
              className="flex items-center gap-2 px-4 py-3 text-base font-medium text-muted hover:text-terracotta rounded-xl hover:bg-terracotta/5 transition-all">
              <Globe className="w-5 h-5" />{lang === 'fr' ? 'العربية' : 'Français'}
            </button>
            <button onClick={() => { setMobileOpen(false); onAccountClick() }}
              className="px-4 py-3 text-base font-medium text-foreground/80 hover:text-terracotta rounded-xl hover:bg-terracotta/5 transition-all text-left">{t('nav.account')}</button>
            <button onClick={() => { scrollTo('#leadForm') }} className="btn-primary mt-2 mx-4">{t('nav.estimate')}</button>
          </div>
        </div>
      )}
    </header>
  )
}