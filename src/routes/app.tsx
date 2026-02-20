import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useIsWalletConnected, useNearWallet } from '@/hooks/useNearWallet';
import PasswordManager from '@/components/PasswordManager';

export const Route = createFileRoute('/app')({
  component: PasswordManagerApp,
});

function PasswordManagerApp() {
  const isConnected = useIsWalletConnected();
  const { loading } = useNearWallet();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[rgb(0,192,139)]"></div>
      </div>
    );
  }

  if (!isConnected && !loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Authentication Required</h1>
          <p className="text-[rgb(var(--foreground-rgb))]/70 mb-6">
            Please connect your NEAR wallet to access the password manager.
          </p>
          <button
            onClick={() => navigate({ to: '/' })}
            className="bg-[rgb(0,192,139)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[rgb(0,169,125)]"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return <PasswordManager />;
}
