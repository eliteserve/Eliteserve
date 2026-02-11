import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { useSubmitContactEnquiry } from '../../hooks/useQueries';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactEnquiryForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
    honeypot: '', // spam protection
  });
  const [lastSubmit, setLastSubmit] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const submitEnquiry = useSubmitContactEnquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.honeypot) {
      return;
    }

    // Throttle check (5 seconds between submissions)
    const now = Date.now();
    if (now - lastSubmit < 5000) {
      toast.error('Please wait a moment before submitting again.');
      return;
    }

    // Validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    try {
      await submitEnquiry.mutateAsync({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      });

      setLastSubmit(now);
      setShowSuccess(true);
      setFormData({ fullName: '', email: '', phone: '', message: '', honeypot: '' });
      toast.success('Your enquiry has been submitted successfully!');

      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit enquiry. Please try again.');
    }
  };

  if (showSuccess) {
    return (
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 text-center space-y-4">
        <div className="flex justify-center">
          <CheckCircle2 className="h-12 w-12 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">Thank You!</h3>
        <p className="text-muted-foreground">
          Your enquiry has been submitted successfully. We'll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="John Doe"
            required
            disabled={submitEnquiry.isPending}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            required
            disabled={submitEnquiry.isPending}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+1 234 567 8900"
          required
          disabled={submitEnquiry.isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your requirements..."
          rows={5}
          required
          disabled={submitEnquiry.isPending}
        />
      </div>

      {/* Honeypot field - hidden from users */}
      <input
        type="text"
        name="website"
        value={formData.honeypot}
        onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
        style={{ position: 'absolute', left: '-9999px' }}
        tabIndex={-1}
        autoComplete="off"
      />

      <Button type="submit" className="w-full" disabled={submitEnquiry.isPending}>
        {submitEnquiry.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Submit Enquiry
      </Button>
    </form>
  );
}
