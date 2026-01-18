"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Filter } from "lucide-react"
import { toast } from "react-toastify"

const zones = [
  {
    id: 10,
    name: "Zona 10",
    projects: 8,
    lat: 14.593,
    lng: -90.5150
  },
  {
    id: 13,
    name: "Zona 13",
    projects: 5,
    lat: 14.587,
    lng: -90.5169
  },
  {
    id: 14,
    name: "Zona 14",
    projects: 12,
    lat: 14.587,
    lng: -90.5149
  },
  {
    id: 15,
    name: "Zona 15",
    projects: 7,
    lat: 14.590,
    lng: -90.51
  }
];


export function MapSection() {
  const [selectedZone, setSelectedZone] = useState<number | null>(null)

    const handleClick = () => {
      toast.info("Esta funcion sigue en desarrollo")
    };

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Ubicaciones premium
          </h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Proyectos estratégicamente ubicados en las zonas más exclusivas de Guatemala
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Mapa interactivo
              </CardTitle>
              <CardDescription>Explora nuestros proyectos por zona</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square bg-secondary/30 rounded-lg overflow-hidden">
                <img src="/guatemala-city-map-with-zones-marked.jpg" alt="Mapa de Guatemala" className="w-full h-full object-cover" />

                {zones.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone.id)}
                    className={`absolute w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-lg hover:scale-110 transition-transform ${
                      selectedZone === zone.id ? "ring-4 ring-primary/50" : ""
                    }`}
                    style={{
                      left: `${((zone.lng + 90.53) / 0.03) * 100}%`,
                      top: `${((14.61 - zone.lat) / 0.03) * 100}%`,
                    }}
                  >
                    {zone.id}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex gap-2 flex-wrap">
                <Button onClick={handleClick} variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Filter className="w-4 h-4" />
                  Todos
                </Button>
                <Button onClick={handleClick} variant="outline" size="sm">
                  Residencial
                </Button>
                <Button onClick={handleClick}  variant="outline" size="sm">
                  Comercial
                </Button>
                <Button onClick={handleClick} variant="outline" size="sm">
                  Industrial
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Zonas disponibles</CardTitle>
                <CardDescription>Selecciona una zona para ver más detalles</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {zones.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone.id)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                      selectedZone === zone.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-lg">{zone.name}</div>
                        <div className="text-sm text-muted-foreground">{zone.projects} proyectos disponibles</div>
                      </div>
                      <Badge variant="secondary">{zone.id}</Badge>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {selectedZone && (
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle>Zona {selectedZone}</CardTitle>
                  <CardDescription>
                    {zones.find((z) => z.id === selectedZone)?.projects} proyectos disponibles
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Zona premium con excelente conectividad, seguridad y plusvalía garantizada.
                  </p>
                  <Button className="w-full">Ver proyectos en esta zona</Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
