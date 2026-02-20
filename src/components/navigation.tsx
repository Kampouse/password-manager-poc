import { Link } from '@tanstack/react-router';
import NearLogo from '@/assets/near-logo.svg';
import { useNearWallet } from '@/hooks/useNearWallet';
import { hotConnector } from '@/lib/connector';
import { WalletType } from '@hot-labs/kit';

export const Navigation = () => {
  const { signedAccountId, connect, disconnect, loading } = useNearWallet();

  const handleWalletAction = async () => {
    if (signedAccountId) {
      await disconnect();
    } else {
      await connect();
    }
  };

  const getButtonLabel = () => {
    if (loading) return 'Connecting...';
    if (signedAccountId) {
      // Truncate address for display
      const shortAddress = `${signedAccountId.slice(0, 6)}...${signedAccountId.slice(-4)}`;
      return shortAddress;
    }
    return 'Connect Wallet';
  };

  return (
    <nav className="flex w-full items-center justify-between px-6 py-4">
      <div className="flex w-full items-center">
        <Link to="/">
          <img
            src={NearLogo}
            alt="NEAR"
            width={30}
            height={24}
            className="relative dark:invert dark:drop-shadow-[0_0_0.3rem_rgba(255,255,255,0.7)]"
          />
        </Link>
        <div className="ml-auto flex items-center gap-3 pt-1">
          <Link
            to="/"
            className="text-[rgb(var(--foreground-rgb))]/80 hover:text-[rgb(0,192,139)] transition-colors px-3 py-2 rounded-lg hover:bg-[rgb(var(--card-rgb))]"
          >
            Home
          </Link>
          {signedAccountId && (
            <Link
              to="/app"
              className="text-[rgb(var(--foreground-rgb))]/80 hover:text-[rgb(0,192,139)] transition-colors px-3 py-2 rounded-lg hover:bg-[rgb(var(--card-rgb))]"
            >
              Password Manager
            </Link>
          )}
          <button
            type="button"
            className={`rounded px-4 py-2 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              signedAccountId
                ? 'bg-[rgb(var(--card-border-rgb))] hover:bg-[rgb(var(--card-rgb))]'
                : 'bg-[rgb(0,192,139)] hover:bg-[rgb(0,169,125)]'
            }`}
            onClick={handleWalletAction}
            disabled={loading}
          >
            {getButtonLabel()}
          </button>
        </div>
      </div>
    </nav>
  );
};
