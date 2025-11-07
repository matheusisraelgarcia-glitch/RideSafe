import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { MessageCircle, AlertCircle, Shield, Zap, Smartphone, Mail, Phone, Clock } from "lucide-react"

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-balance">Support Center</h1>
            <p className="text-xl text-foreground/70">We're here to help. Find answers and get support.</p>
          </div>

          {/* Contact Section */}
          <div className="bg-primary/10 rounded-xl p-8 md:p-12 text-center space-y-6 border border-primary/20">
            <MessageCircle className="w-12 h-12 text-accent mx-auto" />
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Need Immediate Help?</h2>
              <p className="text-foreground/70 max-w-2xl mx-auto">
                Our support team is available to assist you with any questions about RideSafe.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <Button asChild className="bg-accent hover:bg-accent/90 text-primary">
                <a href="mailto:support@ridesafe.com" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Support
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="tel:+1-800-RIDESAFE" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="#" className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Live Chat
                </a>
              </Button>
            </div>
          </div>

          {/* Support Resources Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg border border-border p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg">Getting Started</h3>
              </div>
              <p className="text-foreground/70">Learn how to set up your RideSafe account and activate your NFC tag.</p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Create your account
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Set up emergency profile
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Activate your NFC tag
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Add emergency contacts
                </li>
              </ul>
              <Button variant="ghost" className="p-0 text-primary hover:text-primary/80">
                View guide →
              </Button>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg">Privacy & Security</h3>
              </div>
              <p className="text-foreground/70">Understand how we protect your data and maintain your privacy.</p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  End-to-end encryption
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Data protection policy
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  GDPR compliance
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Control your privacy
                </li>
              </ul>
              <Button variant="ghost" className="p-0 text-primary hover:text-primary/80">
                Learn more →
              </Button>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg">App Help</h3>
              </div>
              <p className="text-foreground/70">Troubleshoot issues with the RideSafe mobile app or web platform.</p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Download & installation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Account recovery
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Syncing issues
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Troubleshooting
                </li>
              </ul>
              <Button variant="ghost" className="p-0 text-primary hover:text-primary/80">
                Get help →
              </Button>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg">Plans & Billing</h3>
              </div>
              <p className="text-foreground/70">Questions about pricing, billing, or upgrading your plan.</p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Plan comparison
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Billing & invoices
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Upgrade or downgrade
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Refund policy
                </li>
              </ul>
              <Button variant="ghost" className="p-0 text-primary hover:text-primary/80">
                View plans →
              </Button>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="bg-card rounded-lg border border-border p-8 md:p-12 space-y-6">
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-2xl font-bold">Still need help?</h2>
              <p className="text-foreground/70">Send us a message and we'll get back to you shortly.</p>
            </div>

            <form className="max-w-2xl mx-auto space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <select className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent">
                <option value="">Select a topic</option>
                <option value="emergency">Emergency & Safety</option>
                <option value="nfc">NFC Tag Issues</option>
                <option value="billing">Billing & Accounts</option>
                <option value="app">App & Technical</option>
                <option value="privacy">Privacy & Security</option>
                <option value="other">Other</option>
              </select>
              <textarea
                placeholder="Describe your issue or question"
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              ></textarea>
              <Button className="w-full bg-primary hover:bg-primary/90">Send Message</Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
