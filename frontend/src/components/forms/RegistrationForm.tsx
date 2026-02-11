import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useSubmitRegistration } from '../../hooks/useQueries';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    phoneNumber: '',
    emailAddress: '',
    occupation: '',
    salary: '',
    honeypot: '',
  });
  const [lastSubmit, setLastSubmit] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const submitRegistration = useSubmitRegistration();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.honeypot) {
      return;
    }

    // Throttle check
    const now = Date.now();
    if (now - lastSubmit < 5000) {
      toast.error('Please wait a moment before submitting again.');
      return;
    }

    // Validation
    if (
      !formData.fullName.trim() ||
      !formData.dateOfBirth ||
      !formData.phoneNumber.trim() ||
      !formData.emailAddress.trim() ||
      !formData.occupation.trim() ||
      !formData.salary.trim()
    ) {
      toast.error('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailAddress)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    try {
      await submitRegistration.mutateAsync({
        fullName: formData.fullName.trim(),
        dateOfBirth: formData.dateOfBirth,
        phoneNumber: formData.phoneNumber.trim(),
        emailAddress: formData.emailAddress.trim(),
        occupation: formData.occupation.trim(),
        salary: formData.salary.trim(),
      });

      setLastSubmit(now);
      setShowSuccess(true);
      setFormData({
        fullName: '',
        dateOfBirth: '',
        phoneNumber: '',
        emailAddress: '',
        occupation: '',
        salary: '',
        honeypot: '',
      });
      toast.success('Your registration has been submitted successfully!');

      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit registration. Please try again.');
    }
  };

  if (showSuccess) {
    return (
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 text-center space-y-4">
        <div className="flex justify-center">
          <CheckCircle2 className="h-12 w-12 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">Registration Submitted!</h3>
        <p className="text-muted-foreground">
          Thank you for your interest. We have received your registration and will contact you soon.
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
            disabled={submitRegistration.isPending}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dateOfBirth">Date of Birth *</Label>
          <Input
            id="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
            required
            disabled={submitRegistration.isPending}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="phoneNumber">Phone Number *</Label>
          <Input
            id="phoneNumber"
            type="tel"
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="+1 234 567 8900"
            required
            disabled={submitRegistration.isPending}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="emailAddress">Email Address *</Label>
          <Input
            id="emailAddress"
            type="email"
            value={formData.emailAddress}
            onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
            placeholder="john@example.com"
            required
            disabled={submitRegistration.isPending}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="occupation">Occupation *</Label>
          <Input
            id="occupation"
            value={formData.occupation}
            onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
            placeholder="Software Engineer"
            required
            disabled={submitRegistration.isPending}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="salary">Salary / Budget *</Label>
          <Input
            id="salary"
            value={formData.salary}
            onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            placeholder="$50,000 - $70,000"
            required
            disabled={submitRegistration.isPending}
          />
        </div>
      </div>

      {/* Honeypot field */}
      <input
        type="text"
        name="website"
        value={formData.honeypot}
        onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
        style={{ position: 'absolute', left: '-9999px' }}
        tabIndex={-1}
        autoComplete="off"
      />

      <Button type="submit" className="w-full" disabled={submitRegistration.isPending}>
        {submitRegistration.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Submit Registration
      </Button>
    </form>
  );
}
