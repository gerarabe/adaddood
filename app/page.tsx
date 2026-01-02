import { Header } from '@/components/marketing/Header';
import { HeroSection } from '@/components/marketing/HeroSection';
import { TrustBar } from '@/components/marketing/TrustBar';
import { FeatureCard } from '@/components/marketing/FeatureCard';
import { Testimonials } from '@/components/marketing/Testimonials';
import { PricingTable } from '@/components/marketing/PricingTable';
import { Footer } from '@/components/marketing/Footer';
import { BookOpen, Headphones, PenTool, Mic } from 'lucide-react';

export default function Home() {
  const modules = [
    {
      title: 'Lesen',
      description: 'Lerne effektive Strategien für das Leseverstehen (Teil 1-3) der Telc B1/B2 Prüfung.',
      icon: BookOpen,
    },
    {
      title: 'Hören',
      description: 'Trainiere dein Hörverstehen mit authentischen Audio-Beispielen und Prüfungsaufgaben.',
      icon: Headphones,
    },
    {
      title: 'Schreiben',
      description: 'Erhalte detailliertes Feedback und KI-Korrekturen für deine Briefe und Aufsätze.',
      icon: PenTool,
    },
    {
      title: 'Sprechen',
      description: 'Übe die mündliche Prüfung mit Partnern im virtuellen Raum oder KI-Simulatoren.',
      icon: Mic,
    },
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <HeroSection />

      <TrustBar />

      <section id="features" className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Deine Prüfungsvorbereitung</h2>
            <p className="text-[var(--muted-foreground)] text-lg max-w-2xl mx-auto">
              Alles was du brauchst, um die Prüfung beim ersten Mal zu bestehen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <FeatureCard key={index} {...module} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <PricingTable />

      <Footer />

    </main>
  );
}
