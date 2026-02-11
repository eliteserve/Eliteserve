import Seo from '../components/Seo';
import RegistrationForm from '../components/forms/RegistrationForm';

export default function RegisterPage() {
  return (
    <>
      <Seo
        title="Want to Hire"
        description="Submit your hiring requirements to Elite Serve for recruitment and staffing services."
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Want to Hire?</h1>
            <p className="text-xl text-muted-foreground">
              Tell us about your requirements and we'll get back to you with the best solutions.
            </p>
          </div>

          {/* Info Section */}
          <div className="bg-muted/30 border rounded-lg p-6 space-y-3">
            <h2 className="text-lg font-semibold">What Happens Next?</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start">
                <span className="mr-2">1.</span>
                <span>Submit your requirements using the form below</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">2.</span>
                <span>Our team will review your submission</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">3.</span>
                <span>We'll contact you to discuss your needs in detail</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">4.</span>
                <span>Receive a customized proposal tailored to your requirements</span>
              </li>
            </ul>
          </div>

          {/* Registration Form */}
          <div className="bg-card border rounded-lg p-8">
            <RegistrationForm />
          </div>
        </div>
      </div>
    </>
  );
}
