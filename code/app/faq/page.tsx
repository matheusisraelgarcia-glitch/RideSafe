import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { AlertCircle, QrCode, Shield, Smartphone, Zap, MessageCircle } from "lucide-react"

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-balance">Frequently Asked Questions</h1>
            <p className="text-xl text-foreground/70">Find answers to common questions about RideSafe</p>
          </div>

          {/* FAQ Section */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold mb-8">Common Questions</h2>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group hover:border-accent/50 transition">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  What should I do in case of an emergency?
                </span>
                <span className="text-accent group-open:rotate-180 transition">▼</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed pl-8">
                <p>If you have an accident while wearing your RideSafe bracelet or tag:</p>
                <ol className="list-decimal list-inside space-y-2 ml-2">
                  <li>A first responder or nearby person can scan your NFC/QR code</li>
                  <li>Your emergency data appears instantly on their phone</li>
                  <li>Emergency contacts are automatically notified (Premium)</li>
                  <li>Your location is shared with rescue services</li>
                </ol>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group hover:border-accent/50 transition">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <QrCode className="w-5 h-5 text-accent flex-shrink-0" />
                  How do I activate my NFC tag?
                </span>
                <span className="text-accent group-open:rotate-180 transition">▼</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed pl-8">
                <ol className="list-decimal list-inside space-y-2">
                  <li>Download the RideSafe app on your smartphone</li>
                  <li>Go to "My Tags" in your dashboard</li>
                  <li>Hold your phone near the NFC tag (a few centimeters away)</li>
                  <li>Confirm activation - your tag is now linked to your account</li>
                  <li>Wear your tag every time you go cycling</li>
                </ol>
                <p className="mt-4">
                  <strong>Tip:</strong> Use multiple tags on different bikes or in your backpack for maximum protection.
                </p>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group hover:border-accent/50 transition">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-accent flex-shrink-0" />
                  How is my data kept secure?
                </span>
                <span className="text-accent group-open:rotate-180 transition">▼</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed pl-8">
                <p>Your data is protected with industry-leading security practices:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>End-to-end encryption on all data</li>
                  <li>Automatic backups on secure servers</li>
                  <li>GDPR and privacy law compliance</li>
                  <li>Access only by authorized first responders in emergencies</li>
                  <li>You control what information is shared</li>
                </ul>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group hover:border-accent/50 transition">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-accent flex-shrink-0" />
                  What apps and platforms are supported?
                </span>
                <span className="text-accent group-open:rotate-180 transition">▼</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed pl-8">
                <p>RideSafe is available on:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>iPhone:</strong> iOS 14+ via App Store
                  </li>
                  <li>
                    <strong>Android:</strong> Android 10+ via Google Play
                  </li>
                  <li>
                    <strong>Web:</strong> Full dashboard at www.ridesafe.com
                  </li>
                </ul>
                <p className="mt-4">All data syncs in real-time across all devices.</p>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group hover:border-accent/50 transition">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-accent flex-shrink-0" />
                  How much does it cost? Can I try it free?
                </span>
                <span className="text-accent group-open:rotate-180 transition">▼</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed pl-8">
                <p>RideSafe offers two plans:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Basic:</strong> $9.99/month with essential features
                  </li>
                  <li>
                    <strong>Premium:</strong> $24.99/month with all features
                  </li>
                </ul>
                <p className="mt-4">Start a 14-day free trial with no credit card required.</p>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group hover:border-accent/50 transition">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  Does RideSafe track my location all the time?
                </span>
                <span className="text-accent group-open:rotate-180 transition">▼</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed pl-8">
                <p>No. RideSafe respects your privacy:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Location is only tracked when you're on an active ride (if enabled)</li>
                  <li>You can disable location tracking in settings anytime</li>
                  <li>Location data is only accessed by you and emergency contacts</li>
                  <li>No background tracking or data selling</li>
                </ul>
              </div>
            </details>

            <details className="bg-card rounded-lg border border-border p-6 cursor-pointer group hover:border-accent/50 transition">
              <summary className="font-semibold text-lg flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  What if my phone is damaged in an accident?
                </span>
                <span className="text-accent group-open:rotate-180 transition">▼</span>
              </summary>
              <div className="mt-4 text-foreground/70 space-y-2 leading-relaxed pl-8">
                <p>Your RideSafe NFC tag works independently of your phone:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>The tag is powered by NFC and doesn't need charging</li>
                  <li>Anyone with an NFC-capable phone can scan your tag</li>
                  <li>Your emergency information is instantly available</li>
                  <li>This works even if your phone is lost or broken</li>
                </ul>
              </div>
            </details>
          </div>

          {/* Support Resources */}
          <div className="bg-primary/5 rounded-xl p-8 md:p-12 border border-primary/20">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg">Live Chat Support</h3>
                <p className="text-foreground/70 text-sm">Chat with our support team in real time</p>
                <Button variant="link" className="p-0 text-primary hover:text-primary/80 h-auto">
                  Start chat →
                </Button>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg">Contact Support</h3>
                <p className="text-foreground/70 text-sm">Email us or call our support team</p>
                <Button asChild variant="link" className="p-0 text-primary hover:text-primary/80 h-auto">
                  <a href="mailto:support@ridesafe.com">support@ridesafe.com →</a>
                </Button>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg">Privacy & Security</h3>
                <p className="text-foreground/70 text-sm">Learn how we protect your data</p>
                <Button variant="link" className="p-0 text-primary hover:text-primary/80 h-auto">
                  Read more →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
