import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { useUpdateSiteContent } from '../../hooks/useQueries';
import { Loader2, Plus, X } from 'lucide-react';
import { toast } from 'sonner';
import type { SiteContent } from '../../backend';

interface SiteContentEditorProps {
  initialContent: SiteContent;
}

export default function SiteContentEditor({ initialContent }: SiteContentEditorProps) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const updateContent = useUpdateSiteContent();

  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateContent.mutateAsync(content);
      toast.success('Site content updated successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update content.');
    }
  };

  const addServiceDescription = () => {
    setContent({
      ...content,
      serviceDescriptions: [...content.serviceDescriptions, ''],
    });
  };

  const updateServiceDescription = (index: number, value: string) => {
    const newDescriptions = [...content.serviceDescriptions];
    newDescriptions[index] = value;
    setContent({ ...content, serviceDescriptions: newDescriptions });
  };

  const removeServiceDescription = (index: number) => {
    setContent({
      ...content,
      serviceDescriptions: content.serviceDescriptions.filter((_, i) => i !== index),
    });
  };

  const addSocialLink = () => {
    setContent({
      ...content,
      socialLinks: [...content.socialLinks, ''],
    });
  };

  const updateSocialLink = (index: number, value: string) => {
    const newLinks = [...content.socialLinks];
    newLinks[index] = value;
    setContent({ ...content, socialLinks: newLinks });
  };

  const removeSocialLink = (index: number) => {
    setContent({
      ...content,
      socialLinks: content.socialLinks.filter((_, i) => i !== index),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="heroText">Home Hero Text</Label>
        <Textarea
          id="heroText"
          value={content.heroText}
          onChange={(e) => setContent({ ...content, heroText: e.target.value })}
          rows={3}
          disabled={updateContent.isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="aboutText">About Us Text</Label>
        <Textarea
          id="aboutText"
          value={content.aboutText}
          onChange={(e) => setContent({ ...content, aboutText: e.target.value })}
          rows={4}
          disabled={updateContent.isPending}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Service Descriptions</Label>
          <Button type="button" size="sm" variant="outline" onClick={addServiceDescription}>
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        {content.serviceDescriptions.map((desc, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={desc}
              onChange={(e) => updateServiceDescription(index, e.target.value)}
              placeholder="Service description..."
              disabled={updateContent.isPending}
            />
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => removeServiceDescription(index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <Label htmlFor="pricingNotes">Pricing Notes</Label>
        <Textarea
          id="pricingNotes"
          value={content.pricingNotes}
          onChange={(e) => setContent({ ...content, pricingNotes: e.target.value })}
          rows={3}
          disabled={updateContent.isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactDetails">Contact Details</Label>
        <Textarea
          id="contactDetails"
          value={content.contactDetails}
          onChange={(e) => setContent({ ...content, contactDetails: e.target.value })}
          rows={3}
          placeholder="Include phone, email, address, etc."
          disabled={updateContent.isPending}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Social Links (LinkedIn, etc.)</Label>
          <Button type="button" size="sm" variant="outline" onClick={addSocialLink}>
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        {content.socialLinks.map((link, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={link}
              onChange={(e) => updateSocialLink(index, e.target.value)}
              placeholder="https://linkedin.com/company/..."
              disabled={updateContent.isPending}
            />
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => removeSocialLink(index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <Button type="submit" disabled={updateContent.isPending}>
        {updateContent.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Save Changes
      </Button>
    </form>
  );
}
