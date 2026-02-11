import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Loader2, FileText, User } from 'lucide-react';
import Seo from '../components/Seo';
import RequireAuth from '../components/auth/RequireAuth';
import ProfileSetupModal from '../components/auth/ProfileSetupModal';
import { useGetCallerUserProfile, useGetMyRegistrations } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';

function UserDashboardContent() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: registrations, isLoading: registrationsLoading } = useGetMyRegistrations();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/' });
    }
  }, [isAuthenticated, navigate]);

  if (profileLoading || registrationsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Seo title="My Dashboard" description="View your Elite Serve profile and registrations." />

      <ProfileSetupModal
        open={showProfileSetup}
        onComplete={() => {
          // Profile setup complete, data will refresh automatically
        }}
      />

      <div className="container py-16 md:py-24">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">My Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back, {userProfile?.name || 'User'}
            </p>
          </div>

          {/* Profile Card */}
          <div className="bg-card border rounded-lg p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">{userProfile?.name}</h2>
                {userProfile?.email && (
                  <p className="text-sm text-muted-foreground">{userProfile.email}</p>
                )}
              </div>
            </div>
          </div>

          {/* Registrations */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-bold">My Registrations</h2>
            </div>

            {!registrations || registrations.length === 0 ? (
              <div className="bg-muted/30 border rounded-lg p-12 text-center space-y-4">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">No Registrations Yet</h3>
                  <p className="text-muted-foreground">
                    You haven't submitted any hiring requests yet.
                  </p>
                </div>
              </div>
            ) : (
              <div className="border rounded-lg overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Full Name</TableHead>
                      <TableHead>Occupation</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Date Submitted</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.map((reg) => (
                      <TableRow key={reg.id.toString()}>
                        <TableCell className="font-medium">{reg.fullName}</TableCell>
                        <TableCell>{reg.occupation}</TableCell>
                        <TableCell>{reg.phoneNumber}</TableCell>
                        <TableCell>{reg.emailAddress}</TableCell>
                        <TableCell className="whitespace-nowrap">
                          {new Date(Number(reg.timestamp) / 1000000).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default function UserDashboardPage() {
  return (
    <RequireAuth>
      <UserDashboardContent />
    </RequireAuth>
  );
}
