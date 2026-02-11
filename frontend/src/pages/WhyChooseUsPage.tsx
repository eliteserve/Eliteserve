import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import Seo from '../components/Seo';
import { STATIC_SITE_CONTENT } from '../content/staticSiteContent';

export default function WhyChooseUsPage() {
  return (
    <>
      <Seo
        title="Why Choose Us"
        description="Discover why Elite Serve is the trusted choice for premium recruitment and staffing services."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Why Choose Elite Serve?</h1>
            <p className="text-xl text-muted-foreground">
              Discover what sets us apart in the recruitment and staffing industry
            </p>
          </div>

          {/* Value Propositions */}
          <section className="grid md:grid-cols-2 gap-8">
            {STATIC_SITE_CONTENT.whyChooseUs.map((item, index) => (
              <div key={index} className="bg-card border rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Additional Benefits */}
          <section className="bg-muted/30 border rounded-lg p-8 space-y-6">
            <h2 className="text-2xl font-bold">The Elite Serve Advantage</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                When you partner with Elite Serve, you're not just hiring a staffing agency—you're gaining a 
                strategic partner committed to your success. Our comprehensive approach ensures:
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span>Reduced hiring time and costs through our efficient processes</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span>Access to a pre-vetted talent pool across multiple industries</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span>Ongoing support and performance monitoring for all placements</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span>Compliance with all labor laws and industry regulations</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span>Dedicated account management for personalized service</span>
                </li>
              </ul>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center space-y-6 pt-8">
            <h2 className="text-3xl font-bold">Ready to Experience the Difference?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust Elite Serve for their staffing needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">Contact Us Today</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/services">View Our Services</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
