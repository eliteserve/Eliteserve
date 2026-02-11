import { SiLinkedin } from 'react-icons/si';
import Seo from '../components/Seo';
import { useSiteContent } from '../hooks/useQueries';
import { BRAND_TOKENS } from '../components/BrandTokens';

export default function ServicesPage() {
  const { data: siteContent } = useSiteContent();

  const linkedInUrl =
    siteContent?.socialLinks?.find((link) => link.includes('linkedin')) || BRAND_TOKENS.linkedInUrl;

  return (
    <>
      <Seo
        title="Services"
        description="Explore Elite Serve's B2B and B2C recruitment, staffing, maid, and security services."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Our Services</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive staffing and service solutions for businesses and individuals
            </p>
          </div>

          {/* B2B Services */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">B2B Services</h2>
            <p className="text-lg text-muted-foreground">
              Elite Serve hires employees and interns internally and deploys them to clients, ensuring 
              quality-controlled services for elite and corporate customers.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">IT & Non-IT Recruitment</h3>
                <p className="text-muted-foreground">
                  Comprehensive recruitment services across all sectors, from technology to operations.
                </p>
              </div>

              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">End-to-End Recruitment</h3>
                <p className="text-muted-foreground">
                  Complete recruitment lifecycle management from sourcing to onboarding.
                </p>
              </div>

              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Long-Term & Short-Term Hiring</h3>
                <p className="text-muted-foreground">
                  Flexible hiring options to meet your business needs, whether permanent or contract-based.
                </p>
              </div>

              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Replacement Guarantee</h3>
                <p className="text-muted-foreground">
                  Replacement guarantee during contract period to ensure continuity and satisfaction.
                </p>
              </div>

              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Managed Staffing Solutions</h3>
                <p className="text-muted-foreground">
                  Complete staffing management under the Elite Serve brand with quality assurance.
                </p>
              </div>

              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Flexible Hiring</h3>
                <p className="text-muted-foreground">
                  Adaptable hiring models to scale your workforce up or down as needed.
                </p>
              </div>
            </div>
          </section>

          {/* B2C Services */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">B2C Services</h2>
            <p className="text-lg text-muted-foreground">
              Premium services directly offered to individuals, ensuring reliability and quality.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Maid Services</h3>
                <p className="text-muted-foreground">
                  Background-verified, reliable domestic help for households. Professional and trustworthy personnel.
                </p>
              </div>

              <div className="bg-card border rounded-lg p-6 space-y-3">
                <h3 className="text-xl font-semibold">Security Services</h3>
                <p className="text-muted-foreground">
                  Professional security personnel for residential and commercial properties with full vetting.
                </p>
              </div>
            </div>
          </section>

          {/* B2C Sourcing Model */}
          <section className="bg-muted/30 border rounded-lg p-8 space-y-4">
            <h3 className="text-2xl font-bold">B2C Service Sourcing Model</h3>
            <p className="text-muted-foreground">
              For B2C services such as maid and security services, Elite Serve follows a structured hiring and screening approach.
            </p>
            <p className="text-muted-foreground">
              Elite Serve sources candidates through reputed hiring platforms, including:
            </p>
            <ul className="space-y-2 text-muted-foreground ml-6">
              <li>• WorkIndia</li>
              <li>• Internshala</li>
              <li>• LinkedIn</li>
              <li>• Apna App</li>
              <li>• Job Hai</li>
              <li>• Other verified hiring portals</li>
            </ul>
            <p className="text-muted-foreground">
              All candidates are shortlisted, screened, and evaluated to ensure suitability and reliability before 
              being recommended or deployed. The objective is to provide the best possible candidates to individual 
              clients based on their specific requirements.
            </p>
          </section>

          {/* B2B Partnership Model */}
          <section className="bg-muted/30 border rounded-lg p-8 space-y-4">
            <h3 className="text-2xl font-bold">B2B Service Partnership Model</h3>
            <p className="text-muted-foreground">
              For B2B services related to maid and security services, Elite Serve operates through a trusted partner model.
            </p>
            <ul className="space-y-2 text-muted-foreground ml-6">
              <li>• Elite Serve carefully selects and collaborates with verified and experienced service companies</li>
              <li>• Only trusted, compliant, and professional vendors are onboarded</li>
              <li>• Partners deliver services under Elite Serve's quality standards</li>
              <li>• Focus on providing premium, reliable, and elite-level services to corporate and high-end clients</li>
            </ul>
            <p className="text-muted-foreground">
              Elite Serve acts as a service aggregator and quality controller, ensuring that businesses receive 
              dependable and well-managed service solutions.
            </p>
          </section>

          {/* Connect Section */}
          <section className="text-center space-y-4 pt-8">
            <h3 className="text-2xl font-bold">Connect With Us</h3>
            <p className="text-muted-foreground">
              Follow us on LinkedIn for updates and opportunities
            </p>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-primary hover:underline"
            >
              <SiLinkedin className="h-5 w-5" />
              <span>Visit our LinkedIn page</span>
            </a>
          </section>
        </div>
      </div>
    </>
  );
}
