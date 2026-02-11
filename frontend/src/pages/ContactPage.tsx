import { Mail, Phone, MapPin } from 'lucide-react';
import { SiLinkedin } from 'react-icons/si';
import Seo from '../components/Seo';
import ContactEnquiryForm from '../components/forms/ContactEnquiryForm';
import { useSiteContent } from '../hooks/useQueries';
import { BRAND_TOKENS } from '../components/BrandTokens';

export default function ContactPage() {
  const { data: siteContent } = useSiteContent();

  const contactDetails =
    siteContent?.contactDetails ||
    'Contact us at info@eliteserve.com or call +1 234 567 8900';

  const linkedInUrl =
    siteContent?.socialLinks?.find((link) => link.includes('linkedin')) || BRAND_TOKENS.linkedInUrl;

  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with Elite Serve for recruitment, staffing, and service enquiries."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
            <p className="text-xl text-muted-foreground">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">info@eliteserve.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">+1 234 567 8900</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Office</h3>
                      <p className="text-muted-foreground">{contactDetails}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-primary hover:underline"
                >
                  <SiLinkedin className="h-5 w-5" />
                  <span>Follow us on LinkedIn</span>
                </a>
              </div>

              <div className="bg-muted/30 border rounded-lg p-6 space-y-2">
                <h3 className="font-semibold">Business Hours</h3>
                <p className="text-sm text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-sm text-muted-foreground">Saturday: 10:00 AM - 4:00 PM</p>
                <p className="text-sm text-muted-foreground">Sunday: Closed</p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
