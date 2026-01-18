import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

const articles = [
  {
    title: "¿Por qué invertir en bienes raíces en Guatemala?",
    excerpt:
      "Descubre las razones por las que el mercado inmobiliario guatemalteco ofrece excelentes oportunidades de inversión.",
    date: "15 Dic 2024",
    image: "/guatemala-city-skyline-investment.jpg",
  },
  {
    title: "Guía completa para comprar tu primera propiedad",
    excerpt: "Todo lo que necesitas saber antes de adquirir tu primer inmueble: financiamiento, documentación y más.",
    date: "10 Dic 2024",
    image: "/couple-buying-first-home.jpg",
  },
  {
    title: "Tendencias del mercado inmobiliario 2025",
    excerpt: "Análisis de las zonas con mayor crecimiento y proyecciones para el próximo año en Guatemala.",
    date: "5 Dic 2024",
    image: "/real-estate-market-trends-chart.jpg",
  },
]

export function Blog() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Blog y recursos</h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Información valiosa para guiar tu inversión inmobiliaria
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </div>
                <CardTitle className="text-xl leading-tight">{article.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 leading-relaxed">{article.excerpt}</CardDescription>
                <Button variant="ghost" className="group/btn p-0 h-auto">
                  Leer más
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline">
            Ver todos los artículos
          </Button>
        </div>
      </div>
    </section>
  )
}
