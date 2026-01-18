"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "María González",
    project: "Torres del Valle",
    // image: "/public/mujerAnonima.png",
    comment:
      "La mejor inversión que he hecho. El equipo fue profesional y la calidad de construcción superó mis expectativas.",
  },
  {
    id: 2,
    name: "Roberto Méndez",
    project: "Residencial Las Colinas",
    // image: "/public/hombreAnonimo.png",
    comment:
      "Proceso transparente desde el inicio. Mi familia está feliz en nuestro nuevo hogar en una zona excelente.",
  },
  {
    id: 3,
    name: "Ana Lucía Ortiz",
    project: "Alameda Residencial",
    // image: "/public/mujerAnonima.png",
    comment: "Asesoría personalizada y financiamiento accesible. Cumplieron con todos los tiempos prometidos.",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Miles de familias han confiado en nosotros para encontrar su hogar ideal
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <Quote className="w-12 h-12 text-primary/20 mb-6" />

              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <img
                    // src={testimonials[currentIndex].image || "/placeholder.svg"}
                    // alt={testimonials[currentIndex].name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
                  />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <p className="text-lg md:text-xl leading-relaxed mb-6 text-balance">
                    {testimonials[currentIndex].comment}
                  </p>

                  <div>
                    <div className="font-semibold text-lg">{testimonials[currentIndex].name}</div>
                    <div className="text-sm text-muted-foreground">
                      Propietario en {testimonials[currentIndex].project}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center items-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prev}>
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-primary w-8" : "bg-border"
                  }`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={next}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
