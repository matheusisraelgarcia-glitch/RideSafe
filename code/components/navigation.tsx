"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">RS</span>
            </div>
            <span className="font-bold text-primary hidden sm:inline">RideSafe</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#como-funciona" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              How it Works
            </Link>
            <Link href="/plans" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              Plans
            </Link>
            <Link href="/faq" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              FAQ
            </Link>
            <Link href="/support" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              Support
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-sm text-primary hover:text-primary/80 transition-colors">
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link href="/#como-funciona" className="block text-sm text-foreground/80 hover:text-primary py-2">
              How it Works
            </Link>
            <Link href="/plans" className="block text-sm text-foreground/80 hover:text-primary py-2">
              Plans
            </Link>
            <Link href="/faq" className="block text-sm text-foreground/80 hover:text-primary py-2">
              FAQ
            </Link>
            <Link href="/support" className="block text-sm text-foreground/80 hover:text-primary py-2">
              Support
            </Link>
            <div className="flex gap-2 pt-2">
              <Link
                href="/login"
                className="flex-1 px-4 py-2 text-sm text-primary border border-primary rounded-lg text-center hover:bg-primary/5 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors text-center"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
