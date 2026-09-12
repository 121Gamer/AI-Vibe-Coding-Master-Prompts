import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAuthStore } from './auto_repair_auth_sync_hook';

interface FeatureGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requiredTier?: 'premium' | 'standard';
}

export const FeatureGuard: React.FC<FeatureGuardProps> = ({
  children,
  fallback,
  requiredTier = 'premium',
}) => {
  const profile = useAuthStore((state) => state.profile);
  const loading = useAuthStore((state) => state.loading);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-900 p-6">
        <Text className="text-sm font-medium text-slate-400">Loading entitlements...</Text>
      </View>
    );
  }

  // Determine user clearance based on store profile
  const isAuthorized = requiredTier === 'premium' ? profile?.isPremium === true : !!profile;

  if (isAuthorized) {
    return <>{children}</>;
  }

  // Dynamic Premium Upgrade Fallback UI (JolyUI Styled with optimal touch targets >= 44px)
  return fallback ? (
    <>{fallback}</>
  ) : (
    <View className="flex-1 items-center justify-center rounded-3xl bg-slate-950 p-8 border border-slate-800 m-4">
      <View className="mb-4 h-14 w-14 items-center justify-center rounded-full bg-amber-500/10">
        <Text className="text-2xl">✨</Text>
      </View>
      
      <Text className="text-xl font-bold text-white mb-2 text-center">
        Premium Feature Locked
      </Text>
      
      <Text className="text-sm text-slate-400 text-center mb-6 max-w-xs leading-relaxed">
        This high-performance workspace module requires an active Premium membership subscription.
      </Text>

      {/* Target strictly optimized for touch (min-h-12 / 48px) */}
      <Pressable 
        className="w-full min-h-[48px] items-center justify-center rounded-2xl bg-amber-500 active:bg-amber-600 px-6 py-3 transition-colors shadow-lg shadow-amber-500/20"
        accessibilityRole="button"
        accessibilityLabel="Upgrade Account to Premium"
      >
        <Text className="text-sm font-semibold text-slate-950">Upgrade Account</Text>
      </Pressable>
    </View>
  );
};