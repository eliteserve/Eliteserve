import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, SiteContent } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Admin Check
export function useIsAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Contact Enquiry
export function useSubmitContactEnquiry() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: { fullName: string; email: string; phone: string; message: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitContactEnquiry(data.fullName, data.email, data.phone, data.message);
    },
  });
}

export function useGetAllContactEnquiries() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['contactEnquiries'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAllContactEnquiries();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Registration
export function useSubmitRegistration() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: {
      fullName: string;
      dateOfBirth: string;
      phoneNumber: string;
      emailAddress: string;
      occupation: string;
      salary: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitRegistration(
        data.fullName,
        data.dateOfBirth,
        data.phoneNumber,
        data.emailAddress,
        data.occupation,
        data.salary
      );
    },
  });
}

export function useGetMyRegistrations() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['myRegistrations'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getMyRegistrations();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetAllRegistrations() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['allRegistrations'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAllRegistrations();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Site Content
export function useSiteContent() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<SiteContent>({
    queryKey: ['siteContent'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getSiteContent();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useUpdateSiteContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: SiteContent) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateSiteContent(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['siteContent'] });
    },
  });
}
