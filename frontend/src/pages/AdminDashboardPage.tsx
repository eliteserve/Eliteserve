import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Loader2, Users, FileText, Settings } from 'lucide-react';
import Seo from '../components/Seo';
import RequireAdmin from '../components/auth/RequireAdmin';
import EnquiriesTable from '../components/admin/EnquiriesTable';
import RegistrationsTable from '../components/admin/RegistrationsTable';
import SiteContentEditor from '../components/admin/SiteContentEditor';
import { useGetAllContactEnquiries, useGetAllRegistrations, useSiteContent } from '../hooks/useQueries';

function AdminDashboardContent() {
  const { data: enquiries, isLoading: enquiriesLoading } = useGetAllContactEnquiries();
  const { data: registrations, isLoading: registrationsLoading } = useGetAllRegistrations();
  const { data: siteContent, isLoading: contentLoading } = useSiteContent();

  if (enquiriesLoading || registrationsLoading || contentLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Seo title="Admin Dashboard" description="Manage Elite Serve enquiries, registrations, and site content." />

      <div className="container py-16 md:py-24">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Manage enquiries, registrations, and site content
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border rounded-lg p-6 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">Total Enquiries</h3>
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-3xl font-bold">{enquiries?.length || 0}</p>
            </div>
            <div className="bg-card border rounded-lg p-6 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">Total Registrations</h3>
                <Users className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-3xl font-bold">{registrations?.length || 0}</p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="enquiries" className="space-y-6">
            <TabsList>
              <TabsTrigger value="enquiries">
                <FileText className="h-4 w-4 mr-2" />
                Contact Enquiries
              </TabsTrigger>
              <TabsTrigger value="registrations">
                <Users className="h-4 w-4 mr-2" />
                Registrations
              </TabsTrigger>
              <TabsTrigger value="content">
                <Settings className="h-4 w-4 mr-2" />
                Site Content
              </TabsTrigger>
            </TabsList>

            <TabsContent value="enquiries" className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold mb-4">Contact Enquiries</h2>
                <EnquiriesTable enquiries={enquiries || []} />
              </div>
            </TabsContent>

            <TabsContent value="registrations" className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold mb-4">Service Registrations</h2>
                <RegistrationsTable registrations={registrations || []} />
              </div>
            </TabsContent>

            <TabsContent value="content" className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold mb-4">Edit Site Content</h2>
                {siteContent && <SiteContentEditor initialContent={siteContent} />}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}

export default function AdminDashboardPage() {
  return (
    <RequireAdmin>
      <AdminDashboardContent />
    </RequireAdmin>
  );
}
