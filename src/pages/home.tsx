import { Link } from '@tanstack/react-router';
import ShieldIcon from '@/assets/shield-icon.svg';

const Home = () => {
  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-24 md:px-24">
      <div className="flex flex-col items-center justify-center text-center max-w-[1100px] w-full z-10">
        <div className="mb-8">
          <img
            src={ShieldIcon}
            alt="Secure Password Manager"
            className="w-24 h-24 mx-auto mb-6"
          />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[rgb(var(--foreground-rgb))] to-[rgb(var(--foreground-rgb))]/70 bg-clip-text text-transparent">
          NEAR Secure Password Manager
        </h1>
        <p className="text-lg md:text-xl text-[rgb(var(--foreground-rgb))]/80 max-w-2xl leading-relaxed mb-8">
          The first decentralized password manager with{' '}
          <span className="font-bold text-[rgb(0,192,139)]">end-to-end encryption</span>
          {' '}powered by NEAR Protocol. Your passwords never leave your device unencrypted.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link
            to="/app"
            className="inline-flex items-center gap-2 bg-[rgb(0,192,139)] text-white px-8 py-4 rounded-lg font-semibold transition-colors hover:bg-[rgb(0,169,125)] text-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Launch Password Manager
          </Link>
          <a
            href="https://github.com/near/fastkv-encrypted"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[rgb(0,192,139)] text-[rgb(0,192,139)] px-8 py-4 rounded-lg font-semibold transition-colors hover:bg-[rgb(0,192,139)] hover:text-white"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            View on GitHub
          </a>
        </div>
      </div>

      {/* Security Features Grid */}
      <div className="mx-auto w-full max-w-[1100px] mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SecurityCard
            icon="🔐"
            title="End-to-End Encryption"
            description="AES-256-GCM encryption ensures your passwords are encrypted before leaving your device"
          />
          <SecurityCard
            icon="🌐"
            title="Decentralized Storage"
            description="Powered by NEAR Protocol - no central server to hack or compromise"
          />
          <SecurityCard
            icon="⚡"
            title="Fast & Reliable"
            description="FastKV backend provides instant access to your passwords anywhere"
          />
          <SecurityCard
            icon="🔑"
            title="TEE Key Wrapping"
            description="OutLayer Trusted Execution Environment protects your encryption keys"
          />
          <SecurityCard
            icon="👤"
            title="NEAR Wallet Auth"
            description="Sign in securely with your NEAR wallet - no passwords to remember"
          />
          <SecurityCard
            icon="🛡️"
            title="Zero Knowledge"
            description="We never see your plaintext passwords - only you can decrypt them"
          />
        </div>
      </div>

      {/* How It Works Section */}
      <div className="mx-auto w-full max-w-[1100px] mt-16">
        <div className="bg-[rgb(var(--card-rgb))] border border-[rgb(var(--card-border-rgb))] rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-[rgb(var(--foreground-rgb))]">
            🔒 How It Works
          </h2>
          <div className="space-y-4">
            <StepCard
              step="1"
              title="Connect Your NEAR Wallet"
              description="Sign in securely using your NEAR wallet. No additional passwords required."
            />
            <StepCard
              step="2"
              title="Add Your Passwords"
              description="Store login credentials for all your websites and applications."
            />
            <StepCard
              step="3"
              title="Automatic Encryption"
              description="Each password is encrypted locally with AES-256-GCM before storage."
            />
            <StepCard
              step="4"
              title="Decentralized Storage"
              description="Encrypted data is stored on NEAR blockchain via FastKV - accessible from anywhere."
            />
            <StepCard
              step="5"
              title="Retrieve Anytime"
              description="Access your passwords from any device with your NEAR wallet."
            />
          </div>
        </div>
      </div>

      {/* Security Architecture */}
      <div className="mx-auto w-full max-w-[1100px] mt-16">
        <div className="bg-[rgb(var(--card-rgb))] border border-[rgb(var(--card-border-rgb))] rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-[rgb(var(--foreground-rgb))]">
            🛡️ Security Architecture
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgb(var(--card-border-rgb))]">
                  <th className="text-left py-3 px-4 font-semibold">Party</th>
                  <th className="text-center py-3 px-4 font-semibold">Sees Plaintext?</th>
                  <th className="text-center py-3 px-4 font-semibold">Sees Ciphertext?</th>
                  <th className="text-center py-3 px-4 font-semibold">Sees Keys?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[rgb(var(--card-border-rgb))/30">
                  <td className="py-3 px-4 font-semibold">Your Device</td>
                  <td className="text-center py-3 px-4"><span className="text-green-500">✓ Yes</span></td>
                  <td className="text-center py-3 px-4"><span className="text-green-500">✓ Yes</span></td>
                  <td className="text-center py-3 px-4"><span className="text-green-500">✓ Yes</span></td>
                </tr>
                <tr className="border-b border-[rgb(var(--card-border-rgb))/30">
                  <td className="py-3 px-4">Storage Server</td>
                  <td className="text-center py-3 px-4"><span className="text-red-500">✗ No</span></td>
                  <td className="text-center py-3 px-4"><span className="text-green-500">✓ Yes</span></td>
                  <td className="text-center py-3 px-4"><span className="text-red-500">✗ No</span></td>
                </tr>
                <tr className="border-b border-[rgb(var(--card-border-rgb))/30">
                  <td className="py-3 px-4">TEE (OutLayer)</td>
                  <td className="text-center py-3 px-4"><span className="text-red-500">✗ No</span></td>
                  <td className="text-center py-3 px-4"><span className="text-red-500">✗ No</span></td>
                  <td className="text-center py-3 px-4"><span className="text-green-500">✓ Yes</span></td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Network</td>
                  <td className="text-center py-3 px-4"><span className="text-red-500">✗ No</span></td>
                  <td className="text-center py-3 px-4"><span className="text-green-500">✓ Yes</span></td>
                  <td className="text-center py-3 px-4"><span className="text-red-500">✗ No</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-[rgb(var(--foreground-rgb))]/60">
            * Your device is the only party that ever sees your plaintext passwords.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mx-auto w-full max-w-[1100px] mt-16">
        <div className="bg-gradient-to-r from-[rgb(0,192,139)]/10 to-[rgb(0,192,139)]/5 border border-[rgb(0,192,139)]/30 rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[rgb(var(--foreground-rgb))]">
            Ready to Secure Your Passwords?
          </h2>
          <p className="text-lg text-[rgb(var(--foreground-rgb))]/80 mb-6">
            Join thousands of users who trust NEAR for their password security.
          </p>
          <Link
            to="/app"
            className="inline-flex items-center gap-2 bg-[rgb(0,192,139)] text-white px-8 py-4 rounded-lg font-semibold transition-colors hover:bg-[rgb(0,169,125)] text-lg"
          >
            Get Started Now
            <span>→</span>
          </Link>
        </div>
      </div>
    </main>
  );
};

function SecurityCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-[rgb(var(--card-rgb))] border border-[rgb(var(--card-border-rgb))] rounded-xl p-6 hover:border-[rgb(0,192,139)]/50 transition-colors">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2 text-[rgb(var(--foreground-rgb))]">{title}</h3>
      <p className="text-sm text-[rgb(var(--foreground-rgb))]/70">{description}</p>
    </div>
  );
}

function StepCard({
  step,
  title,
  description,
}: {
  step: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 bg-[rgb(var(--callout-rgb))] rounded-lg border border-[rgb(var(--callout-border-rgb))]">
      <div className="flex-shrink-0 w-10 h-10 bg-[rgb(0,192,139)] text-white rounded-full flex items-center justify-center font-bold">
        {step}
      </div>
      <div>
        <h3 className="font-semibold mb-1 text-[rgb(var(--foreground-rgb))]">{title}</h3>
        <p className="text-sm text-[rgb(var(--foreground-rgb))]/70">{description}</p>
      </div>
    </div>
  );
}

export default Home;
