"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Calculator } from "lucide-react"

export function MortgageCalculator() {
  const [propertyValue, setPropertyValue] = useState(850000)
  const [downPayment, setDownPayment] = useState(20)
  const [interestRate, setInterestRate] = useState(8.5)
  const [years, setYears] = useState(15)

  const loanAmount = propertyValue * (1 - downPayment / 100)
  const monthlyRate = interestRate / 100 / 12
  const numberOfPayments = years * 12
  const monthlyPayment =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

  return (
    <section id="calculadora" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Calculadora hipotecaria
          </h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Estima tu cuota mensual y planifica tu inversión
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Datos del préstamo
              </CardTitle>
              <CardDescription>Ajusta los valores para calcular tu cuota</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="property-value">Valor de la propiedad</Label>
                <Input
                  id="property-value"
                  type="number"
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(Number(e.target.value))}
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label>Enganche: {downPayment}%</Label>
                <Slider
                  value={[downPayment]}
                  onValueChange={(value) => setDownPayment(value[0])}
                  max={50}
                  min={10}
                  step={5}
                  className="py-4"
                />
                <div className="text-sm text-muted-foreground">
                  Q{((propertyValue * downPayment) / 100).toLocaleString("es-GT")}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tasa de interés: {interestRate}%</Label>
                <Slider
                  value={[interestRate]}
                  onValueChange={(value) => setInterestRate(value[0])}
                  max={15}
                  min={5}
                  step={0.5}
                  className="py-4"
                />
              </div>

              <div className="space-y-2">
                <Label>Plazo: {years} años</Label>
                <Slider
                  value={[years]}
                  onValueChange={(value) => setYears(value[0])}
                  max={30}
                  min={5}
                  step={5}
                  className="py-4"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle>Resultado</CardTitle>
              <CardDescription className="text-primary-foreground/70">Tu cuota mensual estimada</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center py-8">
                <div className="text-5xl md:text-6xl font-bold mb-2">
                  Q{monthlyPayment.toLocaleString("es-GT", { maximumFractionDigits: 0 })}
                </div>
                <div className="text-lg text-primary-foreground/80">por mes</div>
              </div>

              <div className="space-y-4 pt-6 border-t border-primary-foreground/20">
                <div className="flex justify-between">
                  <span className="text-primary-foreground/80">Monto del préstamo</span>
                  <span className="font-semibold">
                    Q{loanAmount.toLocaleString("es-GT", { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-foreground/80">Enganche</span>
                  <span className="font-semibold">
                    Q{((propertyValue * downPayment) / 100).toLocaleString("es-GT", { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-foreground/80">Total a pagar</span>
                  <span className="font-semibold">
                    Q{(monthlyPayment * years * 12).toLocaleString("es-GT", { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
