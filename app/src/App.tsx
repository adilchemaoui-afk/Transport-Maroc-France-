import { useState } from 'react'
import { I18nProvider, useI18n } from '@/lib/i18n'
import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import Calculator from '@/sections/Calculator'
import PackageTypes from '@/sections/PackageTypes'
import HowItWorks from '@/sections/HowItWorks'
import Testimonials from '@/sections/Testimonials'
import Tracking from '@/sections/Tracking'
import LeadForm from '@/sections/LeadForm'
import AuthModal from '@/sections/AuthModal'
import ChatWidget from '@/sections/ChatWidget'
import Footer from '@/sections/Footer'

function AppContent() {
  const [authOpen, setAuthOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const { dir } = useI18n()

  return (
    <div className="min-h-screen bg-gradient-to-br from-sand via-cream to-white" dir={dir}>
      <Header onAccountClick={() => setAuthOpen(true)} />
      <main>
        <Hero onAccountClick={() => setAuthOpen(true)} />
        <Calculator />
        <PackageTypes />
        <HowItWorks />
        <Testimonials />
        <Tracking />
        <LeadForm />
      </main>
      <Footer />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      <ChatWidget isOpen={chatOpen} onToggle={() => setChatOpen(!chatOpen)} />
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  )
}