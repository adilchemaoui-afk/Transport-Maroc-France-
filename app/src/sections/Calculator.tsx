import { useState, useMemo } from 'react'
import { MapPin, Scale, Package, ArrowRight, Clock, ChevronDown } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import CountUp from 'react-countup'

const frenchCities = ['Paris','Lyon','Marseille','Toulouse','Nice','Nantes','Strasbourg','Montpellier','Bordeaux','Lille','Rennes','Reims','Le Havre','Saint-Étienne','Toulon']
const moroccanCities = [
  { name: 'Casablanca', zone: 1 }, { name: 'Rabat', zone: 1 }, { name: 'Tanger', zone: 1 },
  { name: 'Marrakech', zone: 2 }, { name: 'Fès', zone: 2 }, { name: 'Agadir', zone: 3 },
  { name: 'Oujda', zone: 2 }, { name: 'Tétouan', zone: 1 }, { name: 'Ouarzazate', zone: 3 },
  { name: 'Essaouira', zone: 3 }, { name: 'Kenitra', zone: 1 }, { name: 'Safi', zone: 3 },
]
const packageTypes = [
  { key: 'simple', label: 'Colis Standard' }, { key: 'bulky', label: 'Encombrant' },
  { key: 'letters', label: 'Courrier' }, { key: 'keys', label: 'Valeurs' },
  { key: 'electronics', label: 'High-Tech' }, { key: 'food', label: 'Terroir' },
]
const zoneRates = [
  { zone: 1, pricePerKg: 8.5, minDays: 3, maxDays: 7 },
  { zone: 2, pricePerKg: 10.0, minDays: 5, maxDays: 10 },
  { zone: 3, pricePerKg: 12.5, minDays: 7, maxDays: 14 },
]

export default function Calculator() {
  const { t, dir } = useI18n()
  const { ref, isVisible } = useScrollReveal(0.1)
  const [fromCity, setFromCity] = useState('')
  const [toCity, setToCity] = useState('')
  const [weight, setWeight] = useState('')
  const [pkgType, setPkgType] = useState('simple')
  const [showResult, setShowResult] = useState(false)

  const result = useMemo(() => {
    const w = parseFloat(weight)
    if (!w || w <= 0) return null
    const city = moroccanCities.find((c) => c.name === toCity)
    if (!city) return null
    const zone = zoneRates.find((z) => z.zone === city.zone)
    if (!zone) return null
    let basePrice = w * zone.pricePerKg
    if (w >= 50) basePrice *= 0.85
    else if (w >= 20) basePrice *= 0.9
    else if (w >= 10) basePrice *= 0.95
    if (pkgType === 'bulky') basePrice *= 1.2
    if (pkgType === 'keys') basePrice *= 1.15
    if (pkgType === 'electronics') basePrice *= 1.1
    if (pkgType === 'letters') basePrice = Math.max(basePrice, 12)
    if (pkgType === 'food') basePrice *= 1.05
    return { price: Math.round(basePrice * 100) / 100, minDays: zone.minDays, maxDays: zone.maxDays, zone: city.zone }
  }, [weight, toCity, pkgType])

  return (
    <section id="calculator" className="relative py-24 lg:py-32" dir={dir}>
      <div className="absolute inset-0 bg-gradient-to-b from-terracotta/3 via-transparent to-cedar/3 pointer-events-none" />
      <div className="container-max mx-auto section-padding relative z-10">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">{t('calculator.title')}</h2>
            <p className="text-lg text-muted max-w-xl mx-auto">{t('calculator.subtitle')}</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="card-glass p-6 sm:p-8 lg:p-10">
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2"><MapPin className="w-4 h-4 inline mr-1.5 text-terracotta" />{t('calculator.from')}</label>
                  <div className="relative">
                    <select value={fromCity} onChange={(e) => setFromCity(e.target.value)} className="input-modern appearance-none cursor-pointer">
                      <option value="">{t('calculator.from')}</option>
                      {frenchCities.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2"><MapPin className="w-4 h-4 inline mr-1.5 text-cedar" />{t('calculator.to')}</label>
                  <div className="relative">
                    <select value={toCity} onChange={(e) => { setToCity(e.target.value); setShowResult(false) }} className="input-modern appearance-none cursor-pointer">
                      <option value="">{t('calculator.to')}</option>
                      {moroccanCities.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2"><Scale className="w-4 h-4 inline mr-1.5 text-gold" />{t('calculator.weight')}</label>
                  <input type="number" min="0.1" step="0.1" value={weight} onChange={(e) => { setWeight(e.target.value); setShowResult(false) }} placeholder="Ex: 15" className="input-modern" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2"><Package className="w-4 h-4 inline mr-1.5 text-majorelle" />{t('calculator.type')}</label>
                  <div className="relative">
                    <select value={pkgType} onChange={(e) => { setPkgType(e.target.value); setShowResult(false) }} className="input-modern appearance-none cursor-pointer">
                      {packageTypes.map((type) => <option key={type.key} value={type.key}>{type.label}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                  </div>
                </div>
              </div>

              <button onClick={() => { if (fromCity && toCity && weight) setShowResult(true) }} className="w-full btn-primary text-base py-4">
                {t('calculator.calculate')}<ArrowRight className="w-5 h-5" />
              </button>

              {showResult && result && (
                <div className="mt-8 p-6 bg-gradient-to-br from-cedar/5 to-terracotta/5 rounded-2xl border border-cedar/10 animate-slide-up">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex flex-col items-center sm:items-start">
                      <span className="text-sm text-muted mb-1">{t('calculator.price')}</span>
                      <div className="text-4xl font-display font-bold gradient-text"><CountUp end={result.price} duration={0.8} decimals={2} suffix=" €" /></div>
                    </div>
                    <div className="flex flex-col items-center sm:items-start">
                      <span className="text-sm text-muted mb-1">{t('calculator.delay')}</span>
                      <div className="flex items-center gap-2 text-2xl font-bold text-cedar"><Clock className="w-6 h-6" />{result.minDays}-{result.maxDays} {t('calculator.days')}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 max-w-4xl mx-auto">
            <div className="card-solid overflow-hidden">
              <div className="px-6 py-4 bg-gradient-to-r from-terracotta/5 to-cedar/5 border-b border-border/50">
                <h3 className="font-semibold text-foreground">{t('calculator.zonesDesc')}</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr className="border-b border-border/50">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-muted">Zone</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-muted">Villes</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-muted">Prix/kg</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-muted">Délai</th>
                  </tr></thead>
                  <tbody>
                    {[{z:1,c:'Casablanca, Rabat, Tanger, Tétouan, Kenitra',p:'8.50 €',d:'3-7 j'},{z:2,c:'Marrakech, Fès, Oujda',p:'10.00 €',d:'5-10 j'},{z:3,c:'Agadir, Ouarzazate, Essaouira, Safi',p:'12.50 €',d:'7-14 j'}].map((row) => (
                      <tr key={row.z} className="border-b border-border/30 hover:bg-sand/50 transition-colors">
                        <td className="px-6 py-4"><span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-terracotta to-terracotta-dark text-white text-sm font-bold">{row.z}</span></td>
                        <td className="px-6 py-4 text-sm text-foreground">{row.c}</td>
                        <td className="px-6 py-4 text-sm font-bold text-terracotta">{row.p}</td>
                        <td className="px-6 py-4 text-sm text-muted">{row.d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
