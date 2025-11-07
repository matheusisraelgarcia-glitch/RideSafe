"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Pill, AlertCircle } from "lucide-react"

export default function HealthPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance mb-2">Dados de Saúde</h1>
        <p className="text-foreground/60">Informações médicas e de emergência</p>
      </div>

      {/* Blood Type & Allergies */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Heart className="text-red-500" size={18} />
              Tipo Sanguíneo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-4xl font-bold text-primary">O+</div>
              <p className="text-sm text-foreground/60">Seu tipo sanguíneo foi registrado com sucesso</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <AlertCircle className="text-accent" size={18} />
              Alergias
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-muted rounded-full text-sm">Penicilina</span>
                <span className="px-3 py-1 bg-muted rounded-full text-sm">Frutos do Mar</span>
                <button className="px-3 py-1 border border-dashed border-border rounded-full text-sm text-foreground/60 hover:border-primary hover:text-primary transition-colors">
                  + Adicionar
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Medications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pill size={18} />
            Medicações
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="border border-border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium">Atorvastatina</p>
                  <p className="text-sm text-foreground/60">20 mg - Diariamente</p>
                </div>
                <button className="text-sm text-primary hover:underline">Remover</button>
              </div>
            </div>
            <div className="border border-border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium">Metformina</p>
                  <p className="text-sm text-foreground/60">500 mg - 2x ao dia</p>
                </div>
                <button className="text-sm text-primary hover:underline">Remover</button>
              </div>
            </div>
            <button className="w-full py-2 border border-dashed border-border rounded-lg text-sm text-foreground/60 hover:border-primary hover:text-primary transition-colors">
              + Adicionar Medicação
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Health Conditions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart size={18} />
            Condições de Saúde
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <p className="font-medium text-sm">Hipertensão</p>
              <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Controlada</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <p className="font-medium text-sm">Diabetes Tipo 2</p>
              <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Monitorada</span>
            </div>
            <button className="w-full py-2 border border-dashed border-border rounded-lg text-sm text-foreground/60 hover:border-primary hover:text-primary transition-colors">
              + Adicionar Condição
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
