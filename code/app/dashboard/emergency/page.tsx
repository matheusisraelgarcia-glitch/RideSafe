"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Phone, Trash2 } from "lucide-react"

export default function EmergencyPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance mb-2">Contatos de Emergência</h1>
        <p className="text-foreground/60">Pessoas que serão notificadas em caso de emergência</p>
      </div>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Phone className="text-accent" size={18} />
              Meus Contatos
            </CardTitle>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
              + Adicionar Contato
            </button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Contact 1 */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-medium">Maria Silva</p>
                <p className="text-sm text-foreground/60">Esposa</p>
              </div>
              <button className="text-foreground/40 hover:text-destructive transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <p className="text-foreground/60">Telefone:</p>
                <p className="font-medium">(11) 99999-8888</p>
              </div>
              <div className="flex justify-between">
                <p className="text-foreground/60">Email:</p>
                <p className="font-medium">maria@exemplo.com</p>
              </div>
              <div className="flex justify-between">
                <p className="text-foreground/60">Notificações SMS:</p>
                <p className="font-medium text-accent">Ativado</p>
              </div>
            </div>
            <button className="text-sm text-primary hover:underline mt-3">Editar</button>
          </div>

          {/* Contact 2 */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-medium">Pedro Silva</p>
                <p className="text-sm text-foreground/60">Filho</p>
              </div>
              <button className="text-foreground/40 hover:text-destructive transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <p className="text-foreground/60">Telefone:</p>
                <p className="font-medium">(11) 98888-7777</p>
              </div>
              <div className="flex justify-between">
                <p className="text-foreground/60">Email:</p>
                <p className="font-medium">pedro@exemplo.com</p>
              </div>
              <div className="flex justify-between">
                <p className="text-foreground/60">Notificações SMS:</p>
                <p className="font-medium text-accent">Ativado</p>
              </div>
            </div>
            <button className="text-sm text-primary hover:underline mt-3">Editar</button>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Authorization */}
      <Card className="border-accent/50 bg-accent/5">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2 text-accent">
            <AlertCircle size={18} />
            Autorização de Emergência
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground/70 mb-4">
            Autorizo que meus dados de saúde sejam compartilhados com profissionais de emergência e contatos de
            confiança em caso de incidente.
          </p>
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium">Autorizar acesso em emergências</span>
          </label>
        </CardContent>
      </Card>
    </div>
  )
}
