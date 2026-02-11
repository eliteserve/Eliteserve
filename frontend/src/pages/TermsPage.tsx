import Seo from '../components/Seo';

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms & Conditions"
        description="Read Elite Serve's terms and conditions, legal policies, and user responsibilities."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Terms & Conditions</h1>
            <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">1. Introduction</h2>
              <p className="text-muted-foreground">
                Welcome to Elite Serve. These Terms and Conditions govern your use of our services and website. 
                By accessing or using our services, you agree to be bound by these terms.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">2. Services</h2>
              <p className="text-muted-foreground">
                Elite Serve provides recruitment, staffing, and service management solutions for both B2B and B2C clients. 
                All services are subject to availability and acceptance by Elite Serve.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">3. User Responsibilities</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Provide accurate and complete information when registering or submitting enquiries</li>
                <li>Maintain the confidentiality of your account credentials</li>
                <li>Use our services in compliance with all applicable laws and regulations</li>
                <li>Not misuse or attempt to gain unauthorized access to our systems</li>
                <li>Respect the intellectual property rights of Elite Serve and third parties</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">4. Service Terms</h2>
              <p className="text-muted-foreground">
                All service agreements are subject to separate contracts. Pricing, terms, and conditions may vary 
                based on the specific service package and client requirements. Elite Serve reserves the right to 
                modify service offerings and pricing with appropriate notice.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">5. Payment Terms</h2>
              <p className="text-muted-foreground">
                Payment terms will be specified in individual service agreements. All fees are exclusive of applicable 
                taxes unless otherwise stated. Late payments may result in service suspension or termination.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">6. Cancellation and Refunds</h2>
              <p className="text-muted-foreground">
                Cancellation policies vary by service type and will be outlined in your service agreement. 
                Refund eligibility depends on the specific terms of your contract and the stage of service delivery.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">7. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                Elite Serve strives to provide high-quality services but cannot guarantee specific outcomes. 
                Our liability is limited to the fees paid for the specific service in question. We are not liable 
                for indirect, incidental, or consequential damages.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">8. Privacy and Data Protection</h2>
              <p className="text-muted-foreground">
                We collect and process personal information in accordance with applicable data protection laws. 
                Your information will be used solely for providing services and will not be shared with third parties 
                without your consent, except as required by law.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">9. Intellectual Property</h2>
              <p className="text-muted-foreground">
                All content, trademarks, and materials on the Elite Serve website and in our services are the property 
                of Elite Serve or its licensors. You may not use, reproduce, or distribute any content without prior 
                written permission.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">10. Termination</h2>
              <p className="text-muted-foreground">
                Elite Serve reserves the right to terminate or suspend access to services at any time for violation 
                of these terms or for any other reason deemed necessary. Upon termination, all rights granted to you 
                will immediately cease.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">11. Modifications</h2>
              <p className="text-muted-foreground">
                Elite Serve reserves the right to modify these Terms and Conditions at any time. Changes will be 
                effective immediately upon posting to our website. Continued use of our services constitutes 
                acceptance of the modified terms.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">12. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms and Conditions are governed by and construed in accordance with applicable laws. 
                Any disputes arising from these terms will be subject to the exclusive jurisdiction of the 
                appropriate courts.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold">13. Contact Information</h2>
              <p className="text-muted-foreground">
                If you have any questions about these Terms and Conditions, please contact us through our 
                Contact page or via the contact information provided on our website.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
