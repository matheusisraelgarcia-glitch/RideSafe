import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Check } from "lucide-react"

export default function PlansPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-balance">Planos Simples e Transparentes</h1>
            <p className="text-xl text-foreground/70">Escolha o plano perfeito para sua segurança</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Basic Plan */}
            <div className="bg-card rounded-xl border-2 border-border p-8 hover:shadow-lg transition">
              <h2 className="text-2xl font-bold mb-2">Plano Básico</h2>
              <p className="text-foreground/60 mb-6">Essencial para pedalar com segurança</p>

              <div className="mb-8">
                <span className="text-4xl font-bold">R$ 29</span>
                <span className="text-foreground/60">/mês</span>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Perfil de emergência completo",
                  "1 Tag NFC",
                  "Dados vitais (nome, sangue, contato)",
                  "Suporte por email",
                  "Acesso ao painel",
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button asChild className="w-full bg-transparent" variant="outline">
                <Link href="/signup?plan=basic">Escolher Básico</Link>
              </Button>
            </div>

            {/* Premium Plan */}
            <div className="bg-card rounded-xl border-2 border-primary p-8 relative shadow-lg">
              <div className="absolute -top-4 right-6 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                Mais Popular
              </div>

              <h2 className="text-2xl font-bold mb-2">Plano Premium</h2>
              <p className="text-foreground/60 mb-6">Proteção máxima para pedalistas sérios</p>

              <div className="mb-8">
                <span className="text-4xl font-bold">R$ 79</span>
                <span className="text-foreground/60">/mês</span>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Tudo do Plano Básico",
                  "3 Tags NFC/QR",
                  "Histórico de saídas",
                  "Alertas em tempo real",
                  "Suporte prioritário 24/7",
                  "Integração com app mobile",
                  "Dados médicos completos",
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href="/signup?plan=premium">Escolher Premium</Link>
              </Button>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-muted/30 rounded-xl p-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 font-semibold">Recurso</th>
                  <th className="text-center py-4 font-semibold">Básico</th>
                  <th className="text-center py-4 font-semibold">Premium</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ["Tags NFC incluídas", "1", "3"],
                  ["Perfil de emergência", "Sim", "Sim"],
                  ["Suporte por email", "Sim", "Sim"],
                  ["Suporte prioritário 24/7", "Não", "Sim"],
                  ["Histórico de saídas", "Não", "Sim"],
                  ["Alertas em tempo real", "Não", "Sim"],
                  ["App mobile", "Básico", "Completo"],
                  ["Dados médicos avançados", "Não", "Sim"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-3 font-medium">{row[0]}</td>
                    <td className="text-center">
                      {row[1] === "Sim" ? <Check className="w-5 h-5 text-accent mx-auto" /> : row[1]}
                    </td>
                    <td className="text-center">
                      {row[2] === "Sim" ? <Check className="w-5 h-5 text-accent mx-auto" /> : row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FAQ Section */}
          <div className="bg-primary/5 rounded-xl p-8 space-y-6">
            <h3 className="text-2xl font-bold">Perguntas Frequentes sobre Planos</h3>

            <details className="bg-card p-4 rounded-lg cursor-pointer">
              <summary className="font-semibold flex justify-between items-center">
                Posso trocar de plano a qualquer momento?
                <span className="ml-2">+</span>
              </summary>
              <p className="mt-3 text-foreground/70">
                Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. A alteração entra em vigor no
                próximo período de faturamento.
              </p>
            </details>

            <details className="bg-card p-4 rounded-lg cursor-pointer">
              <summary className="font-semibold flex justify-between items-center">
                O que inclui a taxa mensal?
                <span className="ml-2">+</span>
              </summary>
              <p className="mt-3 text-foreground/70">
                A taxa inclui a manutenção do seu perfil de emergência, tags NFC, armazenamento de dados e suporte. As
                tags NFC físicas são enviadas separadamente.
              </p>
            </details>

            <details className="bg-card p-4 rounded-lg cursor-pointer">
              <summary className="font-semibold flex justify-between items-center">
                Há alguma taxa de cancelamento?
                <span className="ml-2">+</span>
              </summary>
              <p className="mt-3 text-foreground/70">
                Não! Você pode cancelar sua assinatura a qualquer momento, sem multas ou taxas ocultas.
              </p>
            </details>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
