"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Bike, AlertCircle, Shield } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-balance mb-2">Bem-vindo, João!</h1>
        <p className="text-foreground/60">Aqui está um resumo do seu perfil de segurança</p>
      </div>

      {/* Status Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Shield size={16} className="text-accent" />
              Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Ativo</div>
            <p className="text-xs text-foreground/60 mt-1">Pulseira sincronizada</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Heart size={16} className="text-red-500" />
              Tipo Sanguíneo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">O+</div>
            <p className="text-xs text-foreground/60 mt-1">Registrado</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertCircle size={16} className="text-accent" />
              Contatos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-foreground/60 mt-1">De emergência</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Bike size={16} className="text-primary" />
              Distância
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">145 km</div>
            <p className="text-xs text-foreground/60 mt-1">Este mês</p>
          </CardContent>
        </Card>
      </div>

      {/* Profile Information */}
      <Card>
        <CardHeader>
          <CardTitle>Informações Pessoais</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-foreground/60 mb-1">Nome Completo</p>
              <p className="font-medium">João Silva</p>
            </div>
            <div>
              <p className="text-xs text-foreground/60 mb-1">Email</p>
              <p className="font-medium">joao@exemplo.com</p>
            </div>
            <div>
              <p className="text-xs text-foreground/60 mb-1">Data de Nascimento</p>
              <p className="font-medium">15/03/1990</p>
            </div>
            <div>
              <p className="text-xs text-foreground/60 mb-1">Telefone</p>
              <p className="font-medium">(11) 98765-4321</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
            Editar Perfil
          </button>
        </CardContent>
      </Card>

      {/* Bracelet Information */}
      <Card>
        <CardHeader>
          <CardTitle>Pulseira NFC</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="font-medium">ID da Pulseira</p>
              <p className="text-sm text-foreground/60 mt-1">NFC-2024-001847</p>
            </div>
            <Badge className="bg-accent text-accent-foreground">Ativa</Badge>
          </div>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-foreground/60 mb-1">Última Sincronização</p>
              <p className="font-medium">Hoje às 10:30</p>
            </div>
            <div>
              <p className="text-foreground/60 mb-1">Bateria</p>
              <p className="font-medium">87%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
