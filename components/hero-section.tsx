import { Button } from "@/components/ui/button"
import { Building2, Phone } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-muted/30 to-background">
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-luxury-building-in-guatemala-city-at-sunset.jpg"
          alt="Edificio moderno en Guatemala"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Building2 className="w-4 h-4" />
            <span>Más de 25 años de experiencia</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-balance leading-tight">
            Encuentra tu próximo hogar en las mejores zonas de Guatemala
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Expertos en proyectos residenciales, comerciales e industriales en zonas premium. Confianza, calidad y
            experiencia respaldada por miles de familias guatemaltecas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" className="text-lg px-8 py-6 w-full sm:w-auto" asChild>
              <Link href="#proyectos">Explorar proyectos</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 w-full sm:w-auto bg-transparent" asChild>
              <Link href="#contacto">
                <Phone className="w-5 h-5 mr-2" />
                Hablar con un asesor
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Proyectos entregados</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">25+</div>
              <div className="text-sm text-muted-foreground">Años de experiencia</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">15K+</div>
              <div className="text-sm text-muted-foreground">Familias satisfechas</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Tasa de satisfacción</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
