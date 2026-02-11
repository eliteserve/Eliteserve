import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Building2 } from 'lucide-react';
import Seo from '../components/Seo';
import { STATIC_SITE_CONTENT } from '../content/staticSiteContent';

export default function IndustriesPage() {
  return (
    <>
      <Seo
        title="Industries We Serve"
        description="Elite Serve provides staffing solutions across multiple industries including technology, healthcare, hospitality, and more."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Industries We Serve</h1>
            <p className="text-xl text-muted-foreground">
              Delivering specialized staffing solutions across diverse sectors
            </p>
          </div>

          {/* Industries Grid */}
          <section className="grid md:grid-cols-2 gap-8">
            {STATIC_SITE_CONTENT.industries.map((industry, index) => (
              <div key={index} className="bg-card border rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{industry.name}</h3>
                    <p className="text-muted-foreground">{industry.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Client Types */}
          <section className="bg-muted/30 border rounded-lg p-8 space-y-6">
            <h2 className="text-2xl font-bold">Who We Work With</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">B2B Clients</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Startups and SMEs</li>
                  <li>• Large Enterprises</li>
                  <li>• Government Organizations</li>
                  <li>• Non-Profit Organizations</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">B2C Clients</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Individual Homeowners</li>
                  <li>• High-Net-Worth Individuals</li>
                  <li>• Property Managers</li>
                  <li>• Residential Communities</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Customized Solutions */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Customized Solutions for Every Industry</h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              We understand that each industry has unique requirements. Our team works closely with you to 
              develop tailored staffing solutions that align with your specific needs, culture, and goals.
            </p>
          </section>

          {/* CTA Section */}
          <section className="text-center space-y-6 pt-8">
            <h2 className="text-3xl font-bold">Let's Discuss Your Staffing Needs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you're in one of these industries or another sector entirely, Elite Serve has the 
              expertise to support your staffing requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
