import { useAuthStore } from './auto_repair_auth_sync_hook';

export interface EntitlementState {
  hasPremium: boolean;
  canAccessBetaFeatures: boolean;
  subscriptionExpiresAt: Date | null;
}

export function useEntitlement(): EntitlementState {
  const profile = useAuthStore((state) => state.profile);

  const hasPremium = profile?.isPremium === true;
  const canAccessBetaFeatures = profile?.betaTester === true || hasPremium;
  
  // Format Firestore Timestamp safety boundaries
  const subscriptionExpiresAt = profile?.subExpiration 
    ? new Date(profile.subExpiration.seconds * 1000) 
    : null;

  return {
    hasPremium,
    canAccessBetaFeatures,
    subscriptionExpiresAt,
  };
}