import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles, User, Clock, Truck, Phone } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

const quickReplies = [
  'Quels sont vos tarifs au kilo ?',
  'Combien de temps pour Casablanca ?',
  'Quels objets sont interdits ?',
  'Comment créer un compte ?',
]

const faqData: Record<string, string> = {
  tarif: 'Nos tarifs au kilo : Zone Nord (Casablanca, Rabat, Tanger) à 8,50€/kg — Zone Centre (Marrakech, Fès) à 10€/kg — Zone Sud (Agadir) à 12,50€/kg. Remises dès 10kg !',
  prix: 'Nos tarifs au kilo : Zone Nord (Casablanca, Rabat, Tanger) à 8,50€/kg — Zone Centre (Marrakech, Fès) à 10€/kg — Zone Sud (Agadir) à 12,50€/kg. Remises dès 10kg !',
  coût: 'Nos tarifs au kilo : Zone Nord (Casablanca, Rabat, Tanger) à 8,50€/kg — Zone Centre (Marrakech, Fès) à 10€/kg — Zone Sud (Agadir) à 12,50€/kg. Remises dès 10kg !',
  délai: 'Les délais sont de 3 à 7 jours pour le nord, 5 à 10 jours pour le centre, et 7 à 14 jours pour le sud du Maroc.',
  temps: 'Les délais sont de 3 à 7 jours pour le nord, 5 à 10 jours pour le centre, et 7 à 14 jours pour le sud du Maroc.',
  casablanca: 'Pour Casablanca (Zone 1), comptez 3 à 7 jours et 8,50€/kg.',
  marrakech: 'Pour Marrakech (Zone 2), comptez 5 à 10 jours et 10€/kg.',
  interdit: 'Sont interdits : armes, produits inflammables, stupéfiants, contrefaçons, liquides dangereux. Produits alimentaires secs acceptés avec déclaration douanière.',
  prohibé: 'Sont interdits : armes, produits inflammables, stupéfiants, contrefaçons, liquides dangereux. Produits alimentaires secs acceptés avec déclaration douanière.',
  suiv: 'Vous pouvez suivre votre colis via la section "Suivi" avec votre numéro de suivi. Notifications SMS et email à chaque étape.',
  track: 'Vous pouvez suivre votre colis via la section "Suivi" avec votre numéro de suivi. Notifications SMS et email à chaque étape.',
  compte: 'Créer un compte prend 2 minutes ! Cliquez sur "Espace Client" ou "Créer un compte" en haut de la page. Vous pourrez suivre tous vos envois.',
  inscription: 'Créer un compte prend 2 minutes ! Cliquez sur "Espace Client" ou "Créer un compte" en haut de la page. Vous pourrez suivre tous vos envois.',
  assurance: 'Tous nos envois incluent une assurance de base. Pour les objets de valeur, nous proposons un scellage sécurisé et une assurance renforcée.',
  paiement: 'Nous acceptons Carte Bancaire, PayPal et Virement bancaire. Le paiement se fait en ligne de manière sécurisée (SSL).',
  emballage: 'Nous fournissons des cartons et matériel d\'emballage. Pour l\'électronique, un emballage anti-choc est inclus. Pour les colis encombrants, le démontage/remontage est possible.',
  poids: 'Nous acceptons tous les poids : de 500g à 200kg+. Les tarifs sont dégressifs à partir de 10kg.',
  remise: 'Oui ! -5% dès 10kg, -10% dès 20kg, -15% dès 50kg. Utilisez le code BIENVENUE pour -15% sur votre premier envoi.',
}

function getAIResponse(text: string): string {
  const lower = text.toLowerCase()
  for (const [keyword, response] of Object.entries(faqData)) {
    if (lower.includes(keyword)) return response
  }
  if (lower.includes('bonjour') || lower.includes('salut') || lower.includes('hello') || lower.includes('bonsoir')) {
    return 'Bonjour ! Je suis Sami, votre assistant TransMaroc. Je peux vous aider sur les tarifs, délais, types de colis, ou vous guider pour créer un compte. Posez-moi votre question !'
  }
  if (lower.includes('humain') || lower.includes('conseiller') || lower.includes('appeler') || lower.includes('téléphone')) {
    return 'Je peux vous transférer à un conseiller humain ! Remplissez le formulaire "Devis personnalisé" ou appelez-nous au +33 1 23 45 67 89. Disponible du lundi au vendredi, 9h-19h.'
  }
  if (lower.includes('merci') || lower.includes('super') || lower.includes('ok')) {
    return 'Avec plaisir ! N\'hésitez pas si vous avez d\'autres questions. Je suis là 24/7 !'
  }
  return 'Je comprends. Pourriez-vous me donner plus de détails ? Je peux vous aider sur les tarifs, délais, types de colis, suivi, ou vous orienter vers un conseiller si besoin.'
}

interface ChatWidgetProps {
  isOpen: boolean
  onToggle: () => void
}

export default function ChatWidget({ isOpen, onToggle }: ChatWidgetProps) {
  const { t, dir } = useI18n()
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: t('chat.greetings') },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const handleSend = (text: string) => {
    if (!text.trim()) return
    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setIsTyping(true)
    setTimeout(() => {
      const response = getAIResponse(text)
      setMessages((prev) => [...prev, { role: 'assistant', text: response }])
      setIsTyping(false)
    }, 1200)
  }

  return (
    <>
      <button onClick={onToggle} className={`fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-full flex items-center justify-center shadow-terracotta transition-all duration-300 hover:scale-110 hover:rotate-3 ${!isOpen ? 'animate-pulse-soft' : ''}`} style={{ direction: dir }}>
        {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
        {!isOpen && <div className="absolute -top-1 -left-1 w-6 h-6 bg-gold rounded-full flex items-center justify-center shadow-md animate-pulse"><Sparkles className="w-3.5 h-3.5 text-white" /></div>}
      </button>

      {isOpen && (
        <div className="fixed bottom-28 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[520px] max-h-[calc(100vh-140px)] bg-white rounded-[2rem] shadow-2xl border border-border/20 flex flex-col overflow-hidden animate-scale-in" style={{ direction: dir }}>
          <div className="bg-gradient-to-r from-terracotta to-terracotta-dark px-6 py-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center relative">
              <Sparkles className="w-6 h-6 text-white" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-terracotta" />
            </div>
            <div>
              <div className="text-white font-bold text-base">{t('chat.name')} <span className="text-white/60 text-xs font-normal ml-1">· {t('chat.title')}</span></div>
              <div className="text-white/70 text-xs flex items-center gap-1"><Clock className="w-3 h-3" />{t('chat.subtitle')}</div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-gradient-to-br from-terracotta to-terracotta-dark text-white rounded-br-md' : 'bg-sand text-foreground rounded-bl-md border border-border/30'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-sand rounded-2xl rounded-bl-md px-4 py-3 border border-border/30">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-5 pb-2 flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button key={reply} onClick={() => handleSend(reply)} className="text-xs bg-sand hover:bg-terracotta/10 text-terracotta px-3 py-2 rounded-xl transition-colors border border-terracotta/15 font-medium">
                  {reply}
                </button>
              ))}
            </div>
          )}

          <div className="p-4 border-t border-border/20 bg-white">
            <div className="flex items-center gap-2">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend(input)} placeholder={t('chat.placeholder')} className="flex-1 bg-sand rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/20 transition-all" />
              <button onClick={() => handleSend(input)} disabled={!input.trim()} className="w-11 h-11 bg-gradient-to-br from-terracotta to-terracotta-dark rounded-xl flex items-center justify-center text-white hover:shadow-md transition-all disabled:opacity-40">
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-center gap-4 mt-3">
              <button onClick={() => handleSend('Je veux parler à un conseiller')} className="text-[11px] text-muted hover:text-terracotta transition-colors flex items-center gap-1">
                <Phone className="w-3 h-3" />{t('chat.transfer')}
              </button>
              <button onClick={() => handleSend('Aidez-moi à créer un compte')} className="text-[11px] text-muted hover:text-terracotta transition-colors flex items-center gap-1">
                <User className="w-3 h-3" />Créer un compte
              </button>
              <button onClick={() => handleSend('Suivre mon colis')} className="text-[11px] text-muted hover:text-terracotta transition-colors flex items-center gap-1">
                <Truck className="w-3 h-3" />Suivi colis
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
