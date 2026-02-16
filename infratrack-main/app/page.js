import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, LayoutDashboard, GraduationCap } from "lucide-react"

import Image from "next/image"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <div className="relative w-8 h-8">
            <Image src="/logo.png" alt="InfraTrack" fill className="object-contain" />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">InfraTrack</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors hidden sm:block" href="/features">
            Features
          </Link>
          <Button asChild size="sm" className="px-6 rounded-full shadow-md bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-105">
            <Link href="/auth/login">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section - New Overlapping Layout */}
        <section className="w-full pt-12 md:pt-24 lg:pt-32 pb-24 bg-gradient-to-br from-indigo-50 via-background to-purple-50 dark:from-background dark:to-muted/20 relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />

          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              {/* Left Content */}
              <div className="flex flex-col justify-center space-y-8 animate-in fade-in slide-in-from-left-4 duration-1000">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary w-fit">
                    <GraduationCap className="h-4 w-4 mr-1" />
                    Smart Campus Solution
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl xl:text-7xl/none text-foreground">
                    Build a Better <span className="text-primary">Campus</span> Together.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl leading-relaxed">
                    The professional platform for reporting infrastructure issues. Empowering students and faculty to maintain a safe, efficient, and transparent learning environment.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="h-14 px-8 rounded-full text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:translate-y-[-2px]">
                    <Link href="/auth/login">
                      Start Reporting <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="h-14 px-8 rounded-full text-base border-2 hover:bg-muted/50 transition-all" asChild>
                    <Link href="/features">Explore Features</Link>
                  </Button>
                </div>
              </div>

              {/* Right Graphics - Replaced with Uploaded Image */}
              <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none flex items-center justify-center animate-in fade-in zoom-in-95 duration-1000 delay-200">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-muted/20">
                  {/* Replaced graphic stack with user-provided image */}
                  <img
                    src="/hero-image.png"
                    alt="Campus Infrastructure Management"
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-50" />

          <div className="container relative z-10 px-4 md:px-6 text-center">
            <div className="flex flex-col items-center space-y-6 max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Ready to Transform Your Campus?</h2>
              <p className="mx-auto max-w-[700px] text-primary-foreground/90 md:text-xl font-light">
                Join the platform bringing transparency and efficiency to over 50 departments.
              </p>
              <Button asChild size="lg" variant="secondary" className="h-14 px-8 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 bg-background text-primary hover:bg-accent">
                <Link href="/auth/login">
                  Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Professional Footer */}
      <footer className="flex flex-col gap-4 sm:flex-row py-8 w-full shrink-0 items-center px-4 md:px-6 border-t bg-muted/10">
        <div className="flex items-center gap-2">
          <div className="relative w-5 h-5">
            <Image src="/logo.png" alt="InfraTrack" fill className="object-contain" />
          </div>
          <p className="text-sm font-semibold text-foreground">InfraTrack</p>
        </div>
        <p className="text-xs text-muted-foreground sm:ml-4 border-l pl-4">&copy; 2026 Academic Systems Inc.</p>
        <nav className="sm:ml-auto flex gap-6">
          <Link className="text-xs font-medium hover:text-primary transition-colors text-muted-foreground" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs font-medium hover:text-primary transition-colors text-muted-foreground" href="#">
            Privacy Policy
          </Link>
          <Link className="text-xs font-medium hover:text-primary transition-colors text-muted-foreground" href="#">
            Support
          </Link>
        </nav>
      </footer>
    </div>
  )
}
