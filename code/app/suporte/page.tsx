import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { MessageCircle, AlertCircle, Shield, Zap, QrCode, Smartphone } from "lucide-react"

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-balance">Centro de Suporte</h1>
            <p className="text-xl text-foreground/70">Encontre respostas e soluções rápidas</p>
          </div>

          {/* Contact Section */}
          <div className="bg-primary/10 rounded-xl p-8 md:p-12 text-center space-y-4">
            <MessageCircle className="w-12 h-12 text-accent mx-auto" />
            <h2 className="text-2xl font-bold">Precisa de ajuda?</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Nossa equipe de suporte está pronta para ajudar. Entre em contato conosco.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90">
                <a href="mailto:suporte@ridesafe.com">Enviar Email</a>
              </Button>
              <Button asChild variant="outline">
                <a href="tel:+5511999999999">Ligar (11) 9999-9999</a>
              </Button>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Perguntas Frequentes</h2>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group" open>
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-accent" />O que fazer em caso de emergência?
                </span>
                <span className="group-open:rotate-180 transition">+</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed">
                <p>Se você sofrer um acidente enquanto usa sua pulseira ou tag RideSafe:</p>
                <ol className="list-decimal list-inside space-y-2 ml-2">
                  <li>Um socorrista ou pessoa próxima pode escanear seu código NFC/QR</li>
                  <li>Seus dados de emergência aparecerão instantaneamente</li>
                  <li>Contatos de emergência serão notificados automaticamente (Premium)</li>
                  <li>Sua localização será compartilhada com serviços de resgate</li>
                </ol>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-accent" />
                  Como ativar sua tag NFC?
                </span>
                <span className="group-open:rotate-180 transition">+</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed">
                <ol className="list-decimal list-inside space-y-2">
                  <li>Baixe o app RideSafe em seu smartphone</li>
                  <li>Acesse "Minhas Tags" no painel</li>
                  <li>Aproxime seu telefone da tag NFC (a alguns centímetros)</li>
                  <li>Confirme a ativação - a tag agora está vinculada à sua conta</li>
                  <li>Use a tag sempre que sair para pedalar</li>
                </ol>
                <p className="mt-4">
                  <strong>Dica:</strong> Use múltiplas tags em diferentes bicicletas ou mochilas para máxima proteção.
                </p>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  Como funciona a segurança dos meus dados?
                </span>
                <span className="group-open:rotate-180 transition">+</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed">
                <p>Seus dados são protegidos com as melhores práticas de segurança:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Criptografia end-to-end em todos os dados</li>
                  <li>Backup automático em servidores seguros</li>
                  <li>Conformidade com LGPD e GDPR</li>
                  <li>Acesso apenas por socorristas autorizados em emergências</li>
                  <li>Você controla qual informação é compartilhada</li>
                </ul>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-accent" />
                  Qual app devo usar?
                </span>
                <span className="group-open:rotate-180 transition">+</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed">
                <p>RideSafe está disponível em:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>iPhone:</strong> iOS 14+ via App Store
                  </li>
                  <li>
                    <strong>Android:</strong> Android 10+ via Google Play
                  </li>
                  <li>
                    <strong>Web:</strong> Painel completo em www.ridesafe.com
                  </li>
                </ul>
                <p className="mt-4">Todos os dados são sincronizados em tempo real entre dispositivos.</p>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-accent" />
                  Quanto custa? Há forma de testar?
                </span>
                <span className="group-open:rotate-180 transition">+</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed">
                <p>RideSafe oferece dois planos:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Básico:</strong> R$ 29/mês com essenciais
                  </li>
                  <li>
                    <strong>Premium:</strong> R$ 79/mês com todos os recursos
                  </li>
                </ul>
                <p className="mt-4">
                  Você pode começar uma avaliação gratuita de 14 dias sem precisar de cartão de crédito.
                </p>
              </div>
            </details>
          </div>

          {/* Additional Resources */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-muted/50 rounded-lg p-6 space-y-4">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-bold text-lg">Chat ao Vivo</h3>
              <p className="text-foreground/70 text-sm">Converse com nosso suporte em tempo real</p>
              <Button variant="ghost" className="p-0 text-primary hover:text-primary/80">
                Iniciar chat →
              </Button>
            </div>

            <div className="bg-muted/50 rounded-lg p-6 space-y-4">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-bold text-lg">Privacidade & Segurança</h3>
              <p className="text-foreground/70 text-sm">Saiba mais sobre como protegemos seus dados</p>
              <Button variant="ghost" className="p-0 text-primary hover:text-primary/80">
                Ler mais →
              </Button>
            </div>

            <div className="bg-muted/50 rounded-lg p-6 space-y-4">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-bold text-lg">Guia Completo</h3>
              <p className="text-foreground/70 text-sm">Acesse documentação detalhada e tutoriais</p>
              <Button variant="ghost" className="p-0 text-primary hover:text-primary/80">
                Explorar →
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
