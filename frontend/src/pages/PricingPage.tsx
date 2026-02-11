import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Check } from 'lucide-react';
import Seo from '../components/Seo';
import { useSiteContent } from '../hooks/useQueries';

export default function PricingPage() {
  const { data: siteContent } = useSiteContent();

  const pricingNotes =
    siteContent?.pricingNotes ||
    'Our pricing is tailored to your specific needs. Contact us for a customized quote.';

  return (
    <>
      <Seo
        title="Pricing"
        description="Explore Elite Serve's flexible pricing models for B2B and B2C services."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Pricing & Packages</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Flexible engagement models designed to meet your business and personal service needs
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* B2B Package */}
            <div className="bg-card border rounded-lg p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">B2B Services</h3>
                <p className="text-muted-foreground">For corporate clients</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">IT & Non-IT recruitment</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Long-term contracts</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Managed staffing solutions</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Replacement guarantee</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Flexible hiring options</span>
                </div>
              </div>
              <Button className="w-full" asChild>
                <Link to="/contact">Request Quote</Link>
              </Button>
            </div>

            {/* B2C Package */}
            <div className="bg-card border rounded-lg p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">B2C Services</h3>
                <p className="text-muted-foreground">For individuals</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Maid services</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Security services</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Background verification</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Reliable personnel</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Quality assurance</span>
                </div>
              </div>
              <Button className="w-full" asChild>
                <Link to="/contact">Request Quote</Link>
              </Button>
            </div>

            {/* Custom Package */}
            <div className="bg-primary text-primary-foreground border rounded-lg p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Custom Solutions</h3>
                <p className="opacity-90">Tailored to your needs</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 mt-0.5" />
                  <span className="text-sm">Personalized service packages</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 mt-0.5" />
                  <span className="text-sm">Scalable solutions</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 mt-0.5" />
                  <span className="text-sm">Dedicated account manager</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 mt-0.5" />
                  <span className="text-sm">Priority support</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="h-5 w-5 mt-0.5" />
                  <span className="text-sm">Custom SLAs</span>
                </div>
              </div>
              <Button variant="secondary" className="w-full" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>

          {/* Engagement Models */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Engagement Models</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-muted/30 border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Short-Term Hiring</h3>
                <p className="text-muted-foreground">
                  Flexible contracts for temporary staffing needs, project-based work, or seasonal requirements.
                </p>
              </div>
              <div className="bg-muted/30 border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Long-Term Hiring</h3>
                <p className="text-muted-foreground">
                  Permanent placements and extended contracts with replacement guarantees and ongoing support.
                </p>
              </div>
            </div>
          </section>

          {/* Pricing Notes */}
          <section className="bg-card border rounded-lg p-8 text-center space-y-4">
            <h3 className="text-2xl font-bold">Custom Pricing</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">{pricingNotes}</p>
            <Button size="lg" asChild>
              <Link to="/contact">Get a Quote</Link>
            </Button>
          </section>
        </div>
      </div>
    </>
  );
}
