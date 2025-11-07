'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Check, Bike, MapPin, Zap, Shield, Smartphone } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-balance mb-6">
                Pedale longe. <span className="text-primary">Continue seguro.</span>
              </h1>
              <p className="text-lg text-foreground/70 mb-8 text-balance">
                Tecnologia que salva vidas. Receba uma pulseira NFC com seus dados vitais. Em caso de emergência, socorristas acessam suas informações instantaneamente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup" className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors text-center">
                  Ative sua Segurança Agora
                </Link>
                <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors">
                  Ver Como Funciona
                </button>
              </div>
            </div>
            
            <div className="relative h-80 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl blur-3xl"></div>
              <div className="relative bg-white/60 backdrop-blur border border-border rounded-2xl h-full flex items-center justify-center">
                <div className="text-center">
                  <Bike className="w-24 h-24 text-primary mx-auto mb-4" />
                  <p className="text-foreground/80 font-medium">Perfil de Emergência</p>
                  <p className="text-sm text-foreground/60">Dados vitais sempre disponíveis</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-20 md:py-28 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Como Funciona
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto text-balance">
              Em 4 passos simples, você ativa sua segurança e oferece tranquilidade a seus entes queridos.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Smartphone,
                title: 'Cadastre-se',
                description: 'Crie sua conta com email e senha'
              },
              {
                icon: MapPin,
                title: 'Escolha seu Plano',
                description: 'Selecione o plano que melhor atende você'
              },
              {
                icon: Zap,
                title: 'Receba sua Pulseira NFC',
                description: 'Pulseira chega em sua casa em 5-7 dias'
              },
              {
                icon: Shield,
                title: 'Emergência Resolvida',
                description: 'Seus dados aparecem instantaneamente'
              },
            ].map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative">
                  <div className="bg-white border border-border rounded-2xl p-6 text-center h-full hover:shadow-lg transition-shadow">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <div className="absolute -top-3 -left-3 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-foreground/60">{step.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 w-6 h-[2px] bg-border transform -translate-y-1/2"></div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Use RideSafe */}
      <section className="py-20 md:py-28 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Por que usar RideSafe?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Segurança Garantida',
                description: 'Seus dados vitais protegidos e criptografados em nossa plataforma'
              },
              {
                icon: Zap,
                title: 'Funciona Offline',
                description: 'A pulseira NFC funciona sem internet em caso de emergência'
              },
              {
                icon: Check,
                title: 'Fácil Ativação',
                description: 'Cadastro rápido e pulseira ativada em 2 minutos'
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-white border border-border rounded-xl p-8">
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-foreground/60">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              O que Ciclistas Dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Marina Silva',
                role: 'Ciclista Amadora',
                text: 'Pedalo com muito mais segurança sabendo que meus dados estão protegidos. Excelente iniciativa!'
              },
              {
                name: 'Carlos Mendes',
                role: 'Ciclista Profissional',
                text: 'Como ciclista de trilha, RideSafe é essencial. Minha paz de espírito não tem preço.'
              },
              {
                name: 'Ana Costa',
                role: 'Ciclista Urbana',
                text: 'Simples de usar e muito eficiente. Recomendo para todo ciclista que leva segurança a sério.'
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-muted rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent">★</span>
                  ))}
                </div>
                <p className="text-foreground/80 mb-4">"{testimonial.text}"</p>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-foreground/60">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6 text-balance">
            Sua Segurança Começa Agora
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-balance">
            Junte-se a milhares de ciclistas que já confiam na RideSafe
          </p>
          <Link 
            href="/signup" 
            className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Começar Agora
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
