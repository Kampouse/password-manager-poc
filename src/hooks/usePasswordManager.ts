/**
 * React Hook for Password Manager
 *
 * Provides a simple interface for the password manager with React Query integration
 */

import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNearWallet } from '@/hooks/useNearWallet';
import {
  initPasswordManager,
  storePassword,
  getPassword,
  deletePassword,
  updatePassword,
  listPasswordKeys,
  type PasswordData,
  type PasswordMetadata,
} from '@/lib/password-manager';

export function usePasswordManager() {
  const { signedAccountId, nearWallet } = useNearWallet();
  const [kv, setKv] = useState<any>(null);
  const queryClient = useQueryClient();

  // Initialize PrivateKV
  const initKV = useCallback(async () => {
    if (!signedAccountId) return null;

    const initialized = await initPasswordManager(
      signedAccountId,
      async (tx) => {
        // Sign transaction using NEAR wallet
        return await nearWallet?.signAndSendTransaction(tx);
      },
      { useMock: import.meta.env.MODE === 'development' }
    );
    setKv(initialized);
    return initialized;
  }, [signedAccountId, nearWallet]);

  // Store a password
  const storeMutation = useMutation({
    mutationFn: async ({
      entryId,
      data,
    }: {
      entryId: string;
      data: PasswordData;
    }) => {
      if (!kv || !signedAccountId) throw new Error('Not initialized');
      return await storePassword(kv, signedAccountId, entryId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['passwords'] });
    },
  });

  // Get a specific password
  const getPasswordQuery = useQuery({
    queryKey: ['password', signedAccountId],
    queryFn: async ({ queryKey }: any) => {
      const [, _, entryId] = queryKey;
      if (!kv || !signedAccountId) return null;
      return await getPassword(kv, signedAccountId, entryId);
    },
    enabled: false, // Don't fetch automatically
  });

  // Delete a password
  const deleteMutation = useMutation({
    mutationFn: async (entryId: string) => {
      if (!kv || !signedAccountId) throw new Error('Not initialized');
      return await deletePassword(kv, signedAccountId, entryId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['passwords'] });
    },
  });

  // Update a password
  const updateMutation = useMutation({
    mutationFn: async ({
      entryId,
      updates,
    }: {
      entryId: string;
      updates: Partial<PasswordData>;
    }) => {
      if (!kv || !signedAccountId) throw new Error('Not initialized');
      return await updatePassword(kv, signedAccountId, entryId, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['passwords'] });
    },
  });

  // List all password keys
  const listQuery = useQuery({
    queryKey: ['passwords', signedAccountId],
    queryFn: async () => {
      if (!kv || !signedAccountId) return [];
      return await listPasswordKeys(kv, signedAccountId);
    },
    enabled: !!kv && !!signedAccountId,
  });

  return {
    initKV,
    storePassword: storeMutation.mutateAsync,
    getPassword: getPasswordQuery.refetch,
    deletePassword: deleteMutation.mutateAsync,
    updatePassword: updateMutation.mutateAsync,
    passwords: listQuery.data || [],
    isLoading: listQuery.isLoading,
    isStoring: storeMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isUpdating: updateMutation.isPending,
  };
}
