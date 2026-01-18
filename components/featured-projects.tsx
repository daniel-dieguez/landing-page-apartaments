"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, Home, Factory, Bed, Maximize, MapPin } from "lucide-react"
import { toast } from "react-toastify"

const projects = [
  {
    id: 1,
    name: "Torres del Valle",
    zone: "Zona 14",
    type: "residential",
    image: "/modern-apartment-tower-guatemala.jpg",
    bedrooms: 3,
    area: 120,
    status: "immediate",
    price: "Q850,000",
  },
  {
    id: 2,
    name: "Plaza Corporativa Central",
    zone: "Zona 10",
    type: "commercial",
    image: "/modern-office-building-guatemala.jpg",
    bedrooms: null,
    area: 250,
    status: "construction",
    price: "Q2,500,000",
  },
  {
    id: 3,
    name: "Residencial Las Colinas",
    zone: "Zona 15",
    type: "residential",
    image: "/luxury-residential-complex-guatemala.jpg",
    bedrooms: 4,
    area: 180,
    status: "immediate",
    price: "Q1,200,000",
  },
  {
    id: 4,
    name: "Parque Industrial Norte",
    zone: "Zona 13",
    type: "industrial",
    image: "/industrial-warehouse-guatemala.jpg",
    bedrooms: null,
    area: 500,
    status: "construction",
    price: "Q3,800,000",
  },
  {
    id: 5,
    name: "Alameda Residencial",
    zone: "Zona 10",
    type: "residential",
    image: "/modern-residential-apartments-guatemala.jpg",
    bedrooms: 2,
    area: 95,
    status: "immediate",
    price: "Q650,000",
  },
  {
    id: 6,
    name: "Centro Comercial Mirador",
    zone: "Zona 14",
    type: "commercial",
    image: "/shopping-center-guatemala.jpg",
    bedrooms: null,
    area: 180,
    status: "construction",
    price: "Q1,850,000",
  },
]

const typeIcons = {
  residential: Home,
  commercial: Building2,
  industrial: Factory,
}

const typeLabels = {
  residential: "Residencial",
  commercial: "Comercial",
  industrial: "Industrial",
}

export function FeaturedProjects() {


  const handleClick = () => {
    toast.info("Esta funcion sigue en desarrollo")
  };


  return (
    <section id="proyectos" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Proyectos destacados
          </h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Descubre nuestra selección de propiedades premium en las mejores zonas de Guatemala
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = typeIcons[project.type as keyof typeof typeIcons]
            return (
              <Card key={project.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge
                    className="absolute top-4 right-4"
                    variant={project.status === "immediate" ? "default" : "secondary"}
                  >
                    {project.status === "immediate" ? "Entrega inmediata" : "En construcción"}
                  </Badge>
                </div>

                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-2xl">{project.name}</CardTitle>
                    <Icon className="w-5 h-5 text-primary flex-shrink-0" />
                  </div>
                  <CardDescription className="flex items-center gap-1 text-base">
                    <MapPin className="w-4 h-4" />
                    {project.zone}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Icon className="w-4 h-4" />
                    <span>{typeLabels[project.type as keyof typeof typeLabels]}</span>
                  </div>

                  <div className="flex gap-4 text-sm">
                    {project.bedrooms && (
                      <div className="flex items-center gap-1">
                        <Bed className="w-4 h-4 text-muted-foreground" />
                        <span>{project.bedrooms} hab.</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Maximize className="w-4 h-4 text-muted-foreground" />
                      <span>{project.area} m²</span>
                    </div>
                  </div>

                  <div className="text-2xl font-bold text-primary">{project.price}</div>
                </CardContent>

                <CardFooter>
                  <Button onClick={handleClick} className="w-full bg-transparent" variant="outline">
                    Ver detalles
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
