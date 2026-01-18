import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

const brochures = [
  {
    title: "Catálogo General 2025",
    description: "Todos nuestros proyectos disponibles",
    pages: 48,
  },
  {
    title: "Guía del Comprador",
    description: "Proceso completo de adquisición",
    pages: 16,
  },
  {
    title: "Opciones de Financiamiento",
    description: "Planes y alianzas bancarias",
    pages: 12,
  },
]

export function Resources() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Descarga nuestros brochures
          </h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Información detallada de todos nuestros proyectos en formato PDF
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {brochures.map((brochure, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{brochure.title}</CardTitle>
                <CardDescription>{brochure.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground mb-4">{brochure.pages} páginas</div>
                <Button className="w-full gap-2">
                  <Download className="w-4 h-4" />
                  Descargar PDF
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
