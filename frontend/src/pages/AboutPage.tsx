import Seo from '../components/Seo';
import { useSiteContent } from '../hooks/useQueries';

export default function AboutPage() {
  const { data: siteContent } = useSiteContent();

  const aboutText =
    siteContent?.aboutText ||
    'Elite Serve is a premier recruitment and staffing services company dedicated to providing quality-controlled personnel solutions for both corporate and individual clients.';

  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Elite Serve's mission, vision, and leadership in recruitment and staffing services."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">About Elite Serve</h1>
            <p className="text-xl text-muted-foreground">
              Your trusted partner in premium recruitment and staffing solutions
            </p>
          </div>

          {/* Company Background */}
          <section className="space-y-4">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p>{aboutText}</p>
            </div>
          </section>

          {/* Vision & Mission */}
          <section className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border rounded-lg p-8 space-y-4">
              <h3 className="text-2xl font-bold">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading provider of elite staffing and service solutions, recognized for quality, 
                reliability, and exceptional client satisfaction across all sectors.
              </p>
            </div>
            <div className="bg-card border rounded-lg p-8 space-y-4">
              <h3 className="text-2xl font-bold">Our Mission</h3>
              <p className="text-muted-foreground">
                To deliver premium, quality-controlled staffing services by hiring, training, and managing 
                personnel under the Elite Serve brand, ensuring excellence in every engagement.
              </p>
            </div>
          </section>

          {/* Service Model */}
          <section className="space-y-4">
            <h2 className="text-3xl font-bold">Our Service Model</h2>
            <div className="bg-muted/30 border rounded-lg p-8 space-y-4">
              <p className="text-lg">
                Elite Serve operates on a unique model where we hire, train, and manage all personnel internally. 
                This ensures that every service delivered carries the Elite Serve quality guarantee.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>All personnel are directly employed and trained by Elite Serve</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Services are delivered under the Elite Serve brand with full accountability</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Quality control and performance monitoring at every stage</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Dedicated support for both corporate and individual clients</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Founder Section */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Leadership</h2>
            <div className="bg-card border rounded-lg p-8 space-y-4">
              <h3 className="text-2xl font-semibold">Founder & CEO, Elite Serve</h3>
              <p className="text-muted-foreground leading-relaxed">
                Under visionary leadership, Elite Serve has grown to become a trusted name in recruitment and 
                staffing services. With a commitment to excellence and a deep understanding of both corporate 
                and individual client needs, our leadership team drives innovation and quality across all service 
                offerings. The focus remains on building long-term partnerships and delivering measurable value 
                to every client we serve.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
