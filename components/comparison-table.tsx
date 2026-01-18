import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "react-toastify"

const projects = [
  { name: "Torres del Valle", zone: "Zona 14", bedrooms: 3, area: "120 m²", status: "immediate", price: "Q850,000" },
  {
    name: "Plaza Corporativa",
    zone: "Zona 10",
    bedrooms: "-",
    area: "250 m²",
    status: "construction",
    price: "Q2,500,000",
  },
  {
    name: "Residencial Las Colinas",
    zone: "Zona 15",
    bedrooms: 4,
    area: "180 m²",
    status: "immediate",
    price: "Q1,200,000",
  },
  {
    name: "Parque Industrial Norte",
    zone: "Zona 13",
    bedrooms: "-",
    area: "500 m²",
    status: "construction",
    price: "Q3,800,000",
  },
  { name: "Alameda Residencial", zone: "Zona 10", bedrooms: 2, area: "95 m²", status: "immediate", price: "Q650,000" },
]

export function ComparisonTable() {


  const handleClick = () => {
    toast.info("Esta funcion sigue en desarrollo")
  };

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Compara proyectos</h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Encuentra la opción perfecta comparando características y precios
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px] font-semibold text-foreground">Proyecto</TableHead>
                <TableHead className="font-semibold text-foreground">Zona</TableHead>
                <TableHead className="font-semibold text-foreground">Habitaciones</TableHead>
                <TableHead className="font-semibold text-foreground">Metraje</TableHead>
                <TableHead className="font-semibold text-foreground">Estado</TableHead>
                <TableHead className="text-right font-semibold text-foreground">Precio aproximado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project, index) => (
                <TableRow key={index} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>{project.zone}</TableCell>
                  <TableCell>{project.bedrooms}</TableCell>
                  <TableCell>{project.area}</TableCell>
                  <TableCell>
                    <Badge variant={project.status === "immediate" ? "default" : "secondary"}>
                      {project.status === "immediate" ? "Inmediata" : "En construcción"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold text-primary">{project.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-8 text-center">
          <Button  size="lg"
            >Ver comparación detallada</Button>
        </div>
      </div>
    </section>
  )
}
