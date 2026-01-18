import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Qué documentos necesito para comprar una propiedad?",
    answer:
      "Necesitarás tu DPI vigente, constancia de ingresos, estados de cuenta bancarios de los últimos 3 meses, y constancia laboral. Nuestro equipo te guiará en cada paso del proceso.",
  },
  {
    question: "¿Puedo apartar una propiedad antes de decidir?",
    answer:
      "Sí, puedes apartar una propiedad con un anticipo. Este monto se aplicará al enganche cuando decidas proceder con la compra. Consulta las condiciones específicas con tu asesor.",
  },
  {
    question: "¿Ofrecen facilidades de pago?",
    answer:
      "Trabajamos con los principales bancos de Guatemala para ofrecerte las mejores opciones de financiamiento. También tenemos planes de pago directo con la desarrolladora en proyectos seleccionados.",
  },
  {
    question: "¿Cuánto tiempo toma el proceso de compra?",
    answer:
      "El proceso completo suele tomar entre 30 y 60 días, dependiendo de la aprobación del crédito y la verificación de documentos. Nuestro equipo trabaja para agilizar cada etapa.",
  },
  {
    question: "¿Las propiedades incluyen garantías?",
    answer:
      "Todos nuestros proyectos cuentan con garantía de construcción. Los detalles específicos varían según el proyecto, pero típicamente incluyen garantía estructural de 5 años y acabados de 1 año.",
  },
  {
    question: "¿Puedo visitar las propiedades antes de comprar?",
    answer:
      "Por supuesto. Ofrecemos tours presenciales programados, además de recorridos virtuales 360° para que explores los proyectos desde la comodidad de tu hogar.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Preguntas frecuentes
            </h2>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              Resolvemos tus dudas sobre el proceso de compra
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
