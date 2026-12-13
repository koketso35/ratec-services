import { useState } from 'react';
import { ServiceCategory } from './data/ratecData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutApproachSection } from './components/AboutApproachSection';
import { ServicesSection } from './components/ServicesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceCategory>(
    'Machine Repairs',
  );
  const [messageHint, setMessageHint] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  const scrollToQuoteForm = () => {
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('q-name');
    if (nameInput instanceof HTMLInputElement) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 350);
    }
  };

  const handleSelectService = (
    service: ServiceCategory,
    detailHint?: string,
    markUrgent?: boolean,
  ) => {
    setSelectedService(service);
    if (detailHint) {
      setMessageHint(detailHint);
    }
    if (typeof markUrgent === 'boolean') {
      setIsUrgent(markUrgent);
    }
    scrollToQuoteForm();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal-900 font-body">
      <Header />

      <main id="top" className="flex-1">
        <HeroSection onRequestQuoteClick={scrollToQuoteForm} />
        <AboutApproachSection />
        <ServicesSection
          selectedService={selectedService}
          onSelectService={handleSelectService}
        />
        <ReviewsSection />
        <QuoteFormSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          messageText={messageHint}
          onMessageChange={setMessageHint}
          isUrgent={isUrgent}
          onUrgentChange={setIsUrgent}
        />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
