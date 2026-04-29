import { createContext, useContext, useState, type ReactNode } from 'react'

interface Translations { [key: string]: string | Translations }

const fr: Translations = {
  nav: { home: 'Accueil', rates: 'Tarifs', packages: 'Colis', tracking: 'Suivi', contact: 'Contact', account: 'Espace Client', estimate: 'Devis gratuit' },
  hero: {
    title: 'Vos colis au Maroc,\nsans friction.',
    subtitle: 'De la France vers toutes les villes du Maroc. Tarifs au kilo transparents, suivi GPS temps réel, et un assistant IA disponible 24/7.',
    cta1: 'Calculer mon tarif', cta2: 'Créer un compte', badge: '10 000+ colis livrés · 4.8/5',
  },
  calculator: {
    title: 'Votre tarif en 3 clics',
    subtitle: 'Pas de formulaire interminable. Entrez vos infos, le prix apparaît instantanément.',
    from: 'Départ (France)', to: 'Arrivée (Maroc)', weight: 'Poids (kg)', type: 'Type de colis',
    calculate: 'Calculer le prix', price: 'Total estimé', delay: 'Délai', zone1: 'Nord', zone2: 'Centre', zone3: 'Sud',
    zonesDesc: 'Tarifs dégressifs dès 10 kg', pricePerKg: '€/kg', days: 'jours',
  },
  packages: {
    title: 'On transporte tout',
    subtitle: 'Des enveloppes aux meubles. Chaque colis mérite le même soin.',
    simple: { title: 'Colis Standard', desc: 'Vêtements, chaussures, objets, documents', weight: '0.5 – 30 kg' },
    bulky: { title: 'Encombrant', desc: 'Meubles, électroménager, matelas', weight: '30 – 200+ kg', note: 'Sur-mesure avec démontage' },
    letters: { title: 'Courrier', desc: 'Papiers administratifs, plis', weight: 'Jusqu\'à 500 g', note: 'Recommandé signé' },
    keys: { title: 'Valeurs', desc: 'Clés, bijoux, objets précieux', weight: 'Jusqu\'à 2 kg', note: 'Assurance + scellé' },
    electronics: { title: 'High-Tech', desc: 'Smartphones, laptops, accessoires', weight: 'Jusqu\'à 5 kg', note: 'Anti-choc + douane' },
    food: { title: 'Terroir', desc: 'Huile d\'argan, épices, produits secs', weight: 'Jusqu\'à 10 kg', note: 'Conforme douane' },
  },
  howItWorks: {
    title: 'Comment ça marche ?',
    subtitle: 'Un processus pensé pour vous faire gagner du temps.',
    step1: { title: 'Créez votre compte', desc: '2 minutes. Une seule adresse à mémoriser.' },
    step2: { title: 'Calculez & payez', desc: 'Prix au kilo affiché instantanément. CB ou PayPal.' },
    step3: { title: 'On vient chercher', desc: 'Enlèvement à domicile ou dépôt proche de chez vous.' },
    step4: { title: 'Vous suivez tout', desc: 'Notifications en temps réel jusqu\'à la livraison.' },
  },
  testimonials: {
    title: 'Ils nous font confiance',
    subtitle: '127 avis vérifiés · Note moyenne 4.8/5',
    karim: 'Colis de 15kg arrivé en 5 jours, parfait ! Service très professionnel.',
    fatima: 'J\'ai envoyé des meubles, service pro et soigné. Je recommande à 100%.',
    youssef: 'Les clés de mon appart sont arrivées en 48h, rassurant et rapide.',
  },
  tracking: {
    title: 'Où est mon colis ?',
    subtitle: 'Tapez votre numéro. On vous dit tout.',
    input: 'N° de suivi', button: 'Localiser',
    step1: 'Ramassage', step2: 'En route', step3: 'Douane', step4: 'Livraison', step5: 'Livré',
  },
  leadForm: {
    title: 'Besoin d\'un devis personnalisé ?',
    subtitle: 'Remplissez ce formulaire. Notre équipe vous rappelle sous 2 heures avec un tarif sur mesure.',
    name: 'Votre nom', email: 'Email', phone: 'Téléphone', cityFr: 'Ville de départ', cityMa: 'Ville d\'arrivée', weight: 'Poids estimé (kg)', message: 'Décrivez votre envoi (optionnel)',
    submit: 'Recevoir mon devis', success: 'Merci ! Nous vous contactons sous 2h.',
    privacy: 'Vos données restent confidentielles. Pas de spam.',
  },
  chat: {
    name: 'Sami', title: 'Assistant IA', subtitle: 'Réponses instantanées',
    placeholder: 'Posez votre question...',
    greetings: 'Salut ! Je suis Sami, l\'assistant TransMaroc. Je peux vous aider sur les tarifs, les délais, les marchandises interdites, ou vous guider pour créer un compte.',
    transfer: 'Parler à un humain',
  },
  auth: {
    login: 'Connexion', register: 'Nouveau compte',
    name: 'Nom complet', email: 'Email', phone: 'Téléphone', addressFr: 'Adresse France', addressMa: 'Adresse Maroc',
    accountType: 'Profil', individual: 'Particulier', merchant: 'Commerçant',
    password: 'Mot de passe', confirmPassword: 'Confirmer', acceptTerms: 'J\'accepte les CGU',
    next: 'Continuer', back: 'Retour', submit: 'Valider', step1: 'Profil', step2: 'Sécurité',
  },
  footer: {
    links: 'Liens', cgv: 'CGV', legal: 'Mentions légales', contact: 'Contact', faq: 'FAQ', blog: 'Blog',
    payment: 'Paiement', follow: 'Réseaux', secure: 'SSL sécurisé',
  },
}

const ar: Translations = {
  nav: { home: 'الرئيسية', rates: 'الأسعار', packages: 'الطرود', tracking: 'التتبع', contact: 'اتصل بنا', account: 'فضاء العميل', estimate: 'عرض مجاني' },
  hero: {
    title: 'طرودكم للمغرب،\nبكل سهولة.',
    subtitle: 'من فرنسا نحو جميع مدن المغرب. أسعار بالكيلو شفافة، تتبع GPS فوري، ومساعد ذكاء اصطناعي متواجد 24/7.',
    cta1: 'احسب التسعيرة', cta2: 'أنشئ حساباً', badge: '10,000+ طرد · 4.8/5',
  },
  calculator: {
    title: 'تسعيرتك في 3 نقرات',
    subtitle: 'لا استمارات طويلة. أدخل معلوماتك، يظهر السعر فوراً.',
    from: 'المغادرة (فرنسا)', to: 'الوصول (المغرب)', weight: 'الوزن (كغ)', type: 'نوع الطرد',
    calculate: 'احسب السعر', price: 'المجموع التقريبي', delay: 'المدة', zone1: 'الشمال', zone2: 'الوسط', zone3: 'الجنوب',
    zonesDesc: 'أسعار تقل من 10 كغ', pricePerKg: '€/كغ', days: 'أيام',
  },
  packages: {
    title: 'ننقل كل شيء',
    subtitle: 'من الظروف إلى الأثاث. كل طرد يستحق نفس العناية.',
    simple: { title: 'طرد عادي', desc: 'ملابس، أحذية، أشياء، وثائق', weight: '0.5 – 30 كغ' },
    bulky: { title: 'ضخم', desc: 'أثاث، أجهزة، مراتب', weight: '30 – 200+ كغ', note: 'خدمة مخصصة مع تفكيك' },
    letters: { title: 'بريد', desc: 'أوراق إدارية، ظروف', weight: 'حتى 500 غ', note: 'مسجل موقع' },
    keys: { title: 'قيم', desc: 'مفاتيح، مجوهرات، أشياء ثمينة', weight: 'حتى 2 كغ', note: 'تأمين + ختم' },
    electronics: { title: 'تقني', desc: 'هواتف، حواسيب، إكسسوارات', weight: 'حتى 5 كغ', note: 'مضاد للصدمات + جمرك' },
    food: { title: 'تراثي', desc: 'زيت أركان، توابل، منتجات جافة', weight: 'حتى 10 كغ', note: 'مطابق للجمارك' },
  },
  howItWorks: {
    title: 'كيف يعمل؟',
    subtitle: 'عملية مصممة لتوفير وقتك.',
    step1: { title: 'أنشئ حسابك', desc: 'دقيقتان. عنوان واحد فقط.\n' },
    step2: { title: 'احسب وادفع', desc: 'السعر بالكيلو يظهر فوراً. بطاقة أو بايبال.' },
    step3: { title: 'نأتي لنأخذه', desc: 'استلام من المنزل أو نقطة إيداع قريبة.' },
    step4: { title: 'تابع كل شيء', desc: 'إشعارات فورية حتى التوصيل.' },
  },
  testimonials: {
    title: 'يثقون بنا',
    subtitle: '127 تقييم موثق · المعدل 4.8/5',
    karim: 'طرد 15 كغ وصل في 5 أيام، ممتاز! خدمة محترفة جداً.',
    fatima: 'أرسلت أثاثاً، خدمة محترفة وراقية. أنصح بشدة.',
    youssef: 'مفاتيح شقتي وصلت في 48 ساعة، سريع وموثوق.',
  },
  tracking: {
    title: 'أين طردي؟',
    subtitle: 'أدخل الرقم. نخبرك بكل شيء.',
    input: 'رقم التتبع', button: 'تحديد الموقع',
    step1: 'الاستلام', step2: 'في الطريق', step3: 'الجمارك', step4: 'التوصيل', step5: 'تم التسليم',
  },
  leadForm: {
    title: 'تحتاج عرضاً مخصصاً؟',
    subtitle: 'املأ هذا النموذج. فريقنا يتصل بك خلال ساعتين بتسعيرة مصممة لك.',
    name: 'اسمك', email: 'البريد', phone: 'الهاتف', cityFr: 'مدينة المغادرة', cityMa: 'مدينة الوصول', weight: 'الوزن التقريبي (كغ)', message: 'صف شحنتك (اختياري)',
    submit: 'استلام عرضي', success: 'شكراً! نتواصل معك خلال ساعتين.',
    privacy: 'بياناتك سرية. لا رسائل مزعجة.',
  },
  chat: {
    name: 'سامي', title: 'مساعد ذكي', subtitle: 'ردود فورية',
    placeholder: 'اكتب سؤالك...',
    greetings: 'مرحباً! أنا سامي، مساعد ترانس ماروك. يمكنني مساعدتك في الأسعار، المدد، البضائح الممنوعة، أو إرشادك لإنشاء حساب.',
    transfer: 'تحدث مع موظف',
  },
  auth: {
    login: 'تسجيل الدخول', register: 'حساب جديد',
    name: 'الاسم الكامل', email: 'البريد', phone: 'الهاتف', addressFr: 'عنوان فرنسا', addressMa: 'عنوان المغرب',
    accountType: 'النوع', individual: 'فرد', merchant: 'تاجر',
    password: 'كلمة المرور', confirmPassword: 'التأكيد', acceptTerms: 'أوافق على الشروط',
    next: 'متابعة', back: 'رجوع', submit: 'تأكيد', step1: 'الملف', step2: 'الأمان',
  },
  footer: {
    links: 'روابط', cgv: 'الشروط', legal: 'قانوني', contact: 'اتصل', faq: 'أسئلة', blog: 'المدونة',
    payment: 'الدفع', follow: 'تابعنا', secure: 'آمن SSL',
  },
}

function getNestedValue(obj: Translations, path: string): string {
  const keys = path.split('.')
  let current: Translations | string = obj
  for (const key of keys) {
    if (typeof current === 'object' && key in current) {
      current = current[key] as Translations | string
    } else {
      return path
    }
  }
  return typeof current === 'string' ? current : path
}

interface I18nContextType {
  lang: 'fr' | 'ar'
  setLang: (lang: 'fr' | 'ar') => void
  t: (key: string) => string
  dir: 'ltr' | 'rtl'
}

const I18nContext = createContext<I18nContextType>({
  lang: 'fr', setLang: () => {}, t: (k: string) => k, dir: 'ltr',
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<'fr' | 'ar'>('fr')
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  const t = (key: string) => getNestedValue(lang === 'fr' ? fr : ar, key)
  return <I18nContext.Provider value={{ lang, setLang, t, dir }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}