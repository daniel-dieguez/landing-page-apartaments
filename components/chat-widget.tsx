"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, X } from "lucide-react"

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="lg"
        className="fixed bottom-6 right-6 rounded-full w-16 h-16 shadow-lg z-50"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>

      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 shadow-2xl z-50 animate-in slide-in-from-bottom-5">
          <CardHeader className="bg-primary text-primary-foreground">
            <CardTitle>Chat en vivo</CardTitle>
            <CardDescription className="text-primary-foreground/80">Un asesor te responderá en breve</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm">¡Hola! 👋 ¿En qué podemos ayudarte hoy?</p>
              </div>
              <div className="text-sm text-muted-foreground text-center py-4">
                Nuestros asesores están disponibles de lunes a viernes, 8:00 AM - 6:00 PM
              </div>
              <Button className="w-full">Iniciar chat</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
