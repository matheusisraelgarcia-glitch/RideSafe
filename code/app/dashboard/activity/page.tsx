"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bike, MapPin, Clock, Zap } from "lucide-react"

export default function ActivityPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance mb-2">Atividade</h1>
        <p className="text-foreground/60">Histórico de passeios e atividades</p>
      </div>

      {/* Activity Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Bike className="text-primary" size={16} />
              Passeios Mês
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-foreground/60 mt-1">Atividades registradas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <MapPin className="text-accent" size={16} />
              Distância Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">145 km</div>
            <p className="text-xs text-foreground/60 mt-1">Últimos 30 dias</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Clock className="text-primary" size={16} />
              Tempo Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24h</div>
            <p className="text-xs text-foreground/60 mt-1">Em movimento</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Zap className="text-accent" size={16} />
              Calorias
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.8k</div>
            <p className="text-xs text-foreground/60 mt-1">Queimadas</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Atividades Recentes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              date: "02 de Dezembro",
              time: "14:30",
              distance: "12.5 km",
              duration: "45 min",
              route: "Parque da Cantareira",
            },
            {
              date: "01 de Dezembro",
              time: "07:15",
              distance: "8.3 km",
              duration: "32 min",
              route: "Ciclovia do Tietê",
            },
            {
              date: "30 de Novembro",
              time: "18:45",
              distance: "15.2 km",
              duration: "58 min",
              route: "Rota Vila Olímpia",
            },
            {
              date: "29 de Novembro",
              time: "06:00",
              distance: "11.8 km",
              duration: "44 min",
              route: "Parque da Mooca",
            },
          ].map((activity, idx) => (
            <div
              key={idx}
              className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-medium">{activity.route}</p>
                  <p className="text-sm text-foreground/60">
                    {activity.date} às {activity.time}
                  </p>
                </div>
                <span className="text-sm font-medium text-primary">{activity.distance}</span>
              </div>
              <div className="flex gap-4 text-xs text-foreground/60">
                <p>Duração: {activity.duration}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
