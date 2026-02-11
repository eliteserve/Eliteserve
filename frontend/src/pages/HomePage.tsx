import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { ArrowRight, Users, Shield, Briefcase, Home } from 'lucide-react';
import Seo from '../components/Seo';
import { useSiteContent } from '../hooks/useQueries';

export default function HomePage() {
  const { data: siteContent } = useSiteContent();

  const heroText = siteContent?.heroText || 'Elite Staffing Solutions for Premium Clients';

  return (
    <>
      <Seo
        title="Home"
        description="Elite Serve provides premium recruitment and staffing services for B2B and B2C clients."
      />

      {/* Hero Section */}
      <section
        className="relative py-20 md:py-32 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/assets/generated/elite-serve-hero-bg.dim_1920x1080.png)',
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(10, 31, 68, 0.85)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background/80" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              {heroText}
            </h1>
            <p className="text-xl text-white/90">
              Professional recruitment, managed staffing, and premium service solutions for corporate and individual clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/register">
                  Want to Hire <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Elite Serve?</h2>
            <p className="text-lg text-muted-foreground">
              Elite Serve is a leading recruitment and staffing services company specializing in both B2B and B2C solutions. 
              We hire, train, and manage personnel to deliver quality-controlled services under the Elite Serve brand.
            </p>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card border rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">B2B Recruitment</h3>
              <p className="text-muted-foreground">
                IT & Non-IT recruitment, long-term contracts, and managed staffing for corporate clients.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Managed Staffing</h3>
              <p className="text-muted-foreground">
                End-to-end staffing solutions with replacement guarantees and flexible hiring options.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Home className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Maid Services</h3>
              <p className="text-muted-foreground">
                Background-verified, reliable domestic help for households and individuals.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Security Services</h3>
              <p className="text-muted-foreground">
                Professional security personnel for residential and commercial properties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
            <p className="text-lg max-w-2xl mx-auto opacity-90">
              Whether you need corporate staffing solutions or premium domestic services, Elite Serve is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/register">Submit Your Requirements</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-primary-foreground/20 hover:bg-primary-foreground/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
