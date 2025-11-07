import Link from "next/link"
import { Mail, Linkedin, Github, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">RS</span>
              </div>
              <span className="font-bold">RideSafe</span>
            </div>
            <p className="text-sm opacity-90">Segurança inteligente para ciclistas em qualquer lugar.</p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Produto</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link href="/#como-funciona" className="hover:opacity-100 transition-opacity">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/plans" className="hover:opacity-100 transition-opacity">
                  Planos
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:opacity-100 transition-opacity">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:opacity-100 transition-opacity">
                  Suporte
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Resources</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link href="/dashboard" className="hover:opacity-100 transition-opacity">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Documentação
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Company</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Legal</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Privacidade
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Termos
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-90">&copy; 2025 RideSafe. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="opacity-90 hover:opacity-100 transition-opacity" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="opacity-90 hover:opacity-100 transition-opacity" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="#" className="opacity-90 hover:opacity-100 transition-opacity" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className="opacity-90 hover:opacity-100 transition-opacity" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
