import { Building2, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer id="contacto" className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="w-8 h-8" />
              <span className="text-2xl font-bold font-serif">Propiedades GT</span>
            </div>
            <p className="text-accent-foreground/80 leading-relaxed mb-6">
              Más de 25 años transformando sueños en realidad. Tu socio de confianza en bienes raíces.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 bg-accent-foreground/10 rounded-full flex items-center justify-center hover:bg-accent-foreground/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-accent-foreground/10 rounded-full flex items-center justify-center hover:bg-accent-foreground/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-accent-foreground/10 rounded-full flex items-center justify-center hover:bg-accent-foreground/20 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-accent-foreground/10 rounded-full flex items-center justify-center hover:bg-accent-foreground/20 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Navegación</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#proyectos"
                  className="text-accent-foreground/80 hover:text-accent-foreground transition-colors"
                >
                  Proyectos
                </Link>
              </li>
              <li>
                <Link href="#" className="text-accent-foreground/80 hover:text-accent-foreground transition-colors">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="#calculadora"
                  className="text-accent-foreground/80 hover:text-accent-foreground transition-colors"
                >
                  Calculadora
                </Link>
              </li>
              <li>
                <Link href="#" className="text-accent-foreground/80 hover:text-accent-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#contacto"
                  className="text-accent-foreground/80 hover:text-accent-foreground transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-accent-foreground/80">Avenida Las Américas 12-85, Zona 14, Guatemala</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-accent-foreground/80">+502 2300-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="text-accent-foreground/80">info@propiedadesgt.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Aliados</h3>
            <div className="space-y-4">
              <div className="bg-accent-foreground/10 p-4 rounded-lg">
                <p className="text-sm text-accent-foreground/80 mb-2">Bancos asociados:</p>
                <ul className="text-sm space-y-1">
                  <li>• Banco Industrial</li>
                  <li>• Banrural</li>
                  <li>• BAM</li>
                  <li>• G&T Continental</li>
                </ul>
              </div>
              <div className="bg-accent-foreground/10 p-4 rounded-lg">
                <p className="text-sm font-semibold">Certificación ISO 9001:2015</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-accent-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-accent-foreground/60">© 2025 Propiedades GT. Todos los derechos reservados.</p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-accent-foreground/60 hover:text-accent-foreground transition-colors">
              Términos y condiciones
            </Link>
            <Link href="#" className="text-accent-foreground/60 hover:text-accent-foreground transition-colors">
              Política de privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
