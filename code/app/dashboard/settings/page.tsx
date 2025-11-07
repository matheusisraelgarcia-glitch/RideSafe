"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Bell, Lock, Smartphone } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance mb-2">Configurações</h1>
        <p className="text-foreground/60">Gerencie suas preferências e segurança</p>
      </div>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell size={18} />
            Notificações
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="font-medium text-sm">Alertas de Emergência</p>
              <p className="text-xs text-foreground/60">Receba notificações de possíveis emergências</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="font-medium text-sm">Notificações por Email</p>
              <p className="text-xs text-foreground/60">Receba atualizações importantes por email</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="font-medium text-sm">Notificações por SMS</p>
              <p className="text-xs text-foreground/60">Receba alertas críticos por SMS</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock size={18} />
            Segurança
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <button className="w-full flex justify-between items-center p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
            <span className="font-medium text-sm">Alterar Senha</span>
            <span className="text-foreground/60">→</span>
          </button>
          <button className="w-full flex justify-between items-center p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
            <span className="font-medium text-sm">Autenticação de Dois Fatores</span>
            <span className="text-foreground/60">→</span>
          </button>
          <button className="w-full flex justify-between items-center p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
            <span className="font-medium text-sm">Dispositivos Conectados</span>
            <span className="text-foreground/60">→</span>
          </button>
        </CardContent>
      </Card>

      {/* Devices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone size={18} />
            Dispositivos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="border border-border rounded-lg p-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-sm">iPhone 14 Pro</p>
                <p className="text-xs text-foreground/60">Último acesso: hoje às 10:30</p>
              </div>
              <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Ativo</span>
            </div>
          </div>
          <div className="border border-border rounded-lg p-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-sm">Samsung Galaxy S23</p>
                <p className="text-xs text-foreground/60">Último acesso: ontem às 14:15</p>
              </div>
              <span className="text-xs bg-muted text-foreground/60 px-2 py-1 rounded">Inativo</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings size={18} />
            Preferências da Conta
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="font-medium text-sm">Idioma</p>
              <p className="text-xs text-foreground/60">Português (Brasil)</p>
            </div>
            <span className="text-foreground/60">→</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="font-medium text-sm">Compartilhamento de Dados</p>
              <p className="text-xs text-foreground/60">Controle quem pode acessar seus dados</p>
            </div>
            <span className="text-foreground/60">→</span>
          </div>
          <button className="w-full mt-4 px-4 py-2 border border-destructive text-destructive rounded-lg hover:bg-destructive/10 transition-colors text-sm font-medium">
            Deletar Conta
          </button>
        </CardContent>
      </Card>
    </div>
  )
}
