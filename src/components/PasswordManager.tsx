import { useState, useEffect } from 'react';
import { useNearWallet } from '@/hooks/useNearWallet';
import { usePasswordManager } from '@/hooks/usePasswordManager';
import {
  validatePasswordData,
  calculatePasswordStrength,
  generateSecurePassword,
} from '@/lib/password-manager';
import type { PasswordData } from '@/lib/password-manager';

export default function PasswordManager() {
  const { signedAccountId } = useNearWallet();
  const { initKV, passwords, isLoading, storePassword, deletePassword } =
    usePasswordManager();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPassword, setSelectedPassword] = useState<PasswordData | null>(
    null
  );
  const [showPassword, setShowPassword] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    if (signedAccountId) {
      initKV();
    }
  }, [signedAccountId, initKV]);

  const categories = [
    'all',
    'social',
    'work',
    'finance',
    'shopping',
    'entertainment',
    'other',
  ];

  const filteredPasswords = passwords.filter((pwd: any) => {
    const matchesSearch =
      pwd.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pwd.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pwd.website?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || pwd.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[rgb(var(--background-rgb))] px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[rgb(var(--foreground-rgb))]">
              🔐 Password Manager
            </h1>
            <p className="text-[rgb(var(--foreground-rgb))]/70 mt-1">
              Securely manage your passwords with end-to-end encryption
            </p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-[rgb(0,192,139)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[rgb(0,169,125)] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Password
          </button>
        </div>

        {/* Account Info */}
        <div className="bg-[rgb(var(--card-rgb))] border border-[rgb(var(--card-border-rgb))] rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[rgb(0,192,139)]/10 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-[rgb(0,192,139)]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-[rgb(var(--foreground-rgb))]/70">Connected as</p>
              <p className="font-semibold text-[rgb(var(--foreground-rgb))]">{signedAccountId}</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search passwords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-[rgb(var(--card-rgb))] border border-[rgb(var(--card-border-rgb))] rounded-lg text-[rgb(var(--foreground-rgb))] placeholder:text-[rgb(var(--foreground-rgb))]/50 focus:outline-none focus:ring-2 focus:ring-[rgb(0,192,139)]"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-[rgb(0,192,139)] text-white'
                    : 'bg-[rgb(var(--card-rgb))] text-[rgb(var(--foreground-rgb))]/70 hover:bg-[rgb(var(--card-border-rgb))]'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Password List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[rgb(0,192,139)]"></div>
          </div>
        ) : filteredPasswords.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2 text-[rgb(var(--foreground-rgb))]">
              No passwords yet
            </h3>
            <p className="text-[rgb(var(--foreground-rgb))]/70 mb-6">
              Add your first password to get started
            </p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[rgb(0,192,139)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[rgb(0,169,125)]"
            >
              Add Your First Password
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredPasswords.map((pwd: any) => (
              <PasswordCard
                key={pwd.id}
                password={pwd}
                isVisible={showPassword[pwd.id] || false}
                onToggleVisibility={() =>
                  setShowPassword((prev) => ({
                    ...prev,
                    [pwd.id]: !prev[pwd.id],
                  }))
                }
                onDelete={() => deletePassword(pwd.id)}
                onEdit={() => setSelectedPassword(pwd)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Password Modal */}
      {isAddModalOpen && (
        <AddPasswordModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={async (data) => {
            const entryId = crypto.randomUUID();
            await storePassword({ entryId, data });
            setIsAddModalOpen(false);
          }}
        />
      )}
    </div>
  );
}

function PasswordCard({
  password,
  isVisible,
  onToggleVisibility,
  onDelete,
  onEdit,
}: {
  password: PasswordData & { id: string };
  isVisible: boolean;
  onToggleVisibility: () => void;
  onDelete: () => void;
  onEdit: () => void;
}) {
  const strength = calculatePasswordStrength(password.password);

  return (
    <div className="bg-[rgb(var(--card-rgb))] border border-[rgb(var(--card-border-rgb))] rounded-lg p-5 hover:border-[rgb(0,192,139)]/30 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[rgb(0,192,139)] to-[rgb(0,169,125)] rounded-lg flex items-center justify-center text-white font-bold">
            {password.title.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-[rgb(var(--foreground-rgb))]">
              {password.title}
            </h3>
            {password.website && (
              <a
                href={password.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[rgb(0,192,139)] hover:underline"
              >
                {password.website}
              </a>
            )}
          </div>
        </div>
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            strength.strength === 'strong'
              ? 'bg-green-500/20 text-green-500'
              : strength.strength === 'good'
              ? 'bg-blue-500/20 text-blue-500'
              : strength.strength === 'fair'
              ? 'bg-yellow-500/20 text-yellow-500'
              : 'bg-red-500/20 text-red-500'
          }`}
        >
          {strength.strength}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-[rgb(var(--foreground-rgb))]/70">Username:</span>
          <span className="font-medium text-[rgb(var(--foreground-rgb))]">
            {password.username}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[rgb(var(--foreground-rgb))]/70">Password:</span>
          <div className="flex items-center gap-2">
            <span className="font-medium text-[rgb(var(--foreground-rgb))] font-mono">
              {isVisible ? password.password : '••••••••'}
            </span>
            <button
              onClick={onToggleVisibility}
              className="text-[rgb(var(--foreground-rgb))]/50 hover:text-[rgb(var(--foreground-rgb))]"
            >
              {isVisible ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-4 pt-4 border-t border-[rgb(var(--card-border-rgb))]">
        <button
          onClick={onEdit}
          className="flex-1 py-2 px-3 rounded bg-[rgb(var(--callout-rgb))] text-[rgb(var(--foreground-rgb))] text-sm font-medium hover:bg-[rgb(var(--callout-border-rgb))] transition-colors"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="flex-1 py-2 px-3 rounded bg-red-500/10 text-red-500 text-sm font-medium hover:bg-red-500/20 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function AddPasswordModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (data: PasswordData) => Promise<void>;
}) {
  const [formData, setFormData] = useState<PasswordData>({
    title: '',
    username: '',
    password: '',
    website: '',
    category: 'general',
    notes: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const strength = calculatePasswordStrength(formData.password || '');
  const validation = validatePasswordData(formData);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.valid) return;

    setIsSaving(true);
    try {
      await onSave(formData);
    } finally {
      setIsSaving(false);
    }
  };

  const generatePassword = () => {
    setFormData((prev) => ({
      ...prev,
      password: generateSecurePassword({ length: 16 }),
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[rgb(var(--card-rgb))] rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[rgb(var(--foreground-rgb))]">
              Add New Password
            </h2>
            <button
              onClick={onClose}
              className="text-[rgb(var(--foreground-rgb))]/50 hover:text-[rgb(var(--foreground-rgb))]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[rgb(var(--foreground-rgb))] mb-1">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 bg-[rgb(var(--callout-rgb))] border border-[rgb(var(--callout-border-rgb))] rounded-lg text-[rgb(var(--foreground-rgb))] focus:outline-none focus:ring-2 focus:ring-[rgb(0,192,139)]"
                placeholder="e.g., Google Account"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[rgb(var(--foreground-rgb))] mb-1">
                Website
              </label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full px-3 py-2 bg-[rgb(var(--callout-rgb))] border border-[rgb(var(--callout-border-rgb))] rounded-lg text-[rgb(var(--foreground-rgb))] focus:outline-none focus:ring-2 focus:ring-[rgb(0,192,139)]"
                placeholder="https://example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[rgb(var(--foreground-rgb))] mb-1">
                Username / Email *
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-3 py-2 bg-[rgb(var(--callout-rgb))] border border-[rgb(var(--callout-border-rgb))] rounded-lg text-[rgb(var(--foreground-rgb))] focus:outline-none focus:ring-2 focus:ring-[rgb(0,192,139)]"
                placeholder="username@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[rgb(var(--foreground-rgb))] mb-1">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-3 py-2 bg-[rgb(var(--callout-rgb))] border border-[rgb(var(--callout-border-rgb))] rounded-lg text-[rgb(var(--foreground-rgb))] focus:outline-none focus:ring-2 focus:ring-[rgb(0,192,139)] pr-20"
                  placeholder="••••••••"
                  required
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 text-[rgb(var(--foreground-rgb))]/50 hover:text-[rgb(var(--foreground-rgb))]"
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                  <button
                    type="button"
                    onClick={generatePassword}
                    className="p-1 text-[rgb(0,192,139)] hover:text-[rgb(0,169,125)]"
                    title="Generate secure password"
                  >
                    🎲
                  </button>
                </div>
              </div>
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-[rgb(var(--callout-border-rgb))] rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          strength.strength === 'strong'
                            ? 'bg-green-500'
                            : strength.strength === 'good'
                            ? 'bg-blue-500'
                            : strength.strength === 'fair'
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(100, strength.score)}%` }}
                      />
                    </div>
                    <span className="text-xs text-[rgb(var(--foreground-rgb))]/70">
                      {strength.strength}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[rgb(var(--foreground-rgb))] mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 bg-[rgb(var(--callout-rgb))] border border-[rgb(var(--callout-border-rgb))] rounded-lg text-[rgb(var(--foreground-rgb))] focus:outline-none focus:ring-2 focus:ring-[rgb(0,192,139)]"
              >
                <option value="general">General</option>
                <option value="social">Social Media</option>
                <option value="work">Work</option>
                <option value="finance">Finance</option>
                <option value="shopping">Shopping</option>
                <option value="entertainment">Entertainment</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[rgb(var(--foreground-rgb))] mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-2 bg-[rgb(var(--callout-rgb))] border border-[rgb(var(--callout-border-rgb))] rounded-lg text-[rgb(var(--foreground-rgb))] focus:outline-none focus:ring-2 focus:ring-[rgb(0,192,139)] resize-none"
                rows={3}
                placeholder="Additional notes..."
              />
            </div>

            {!validation.valid && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                <p className="text-sm text-red-500">
                  Please fix the following errors:
                </p>
                <ul className="text-sm text-red-400 list-disc list-inside">
                  {validation.errors.map((error, i) => (
                    <li key={i}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2 px-4 rounded-lg bg-[rgb(var(--callout-rgb))] text-[rgb(var(--foreground-rgb))] font-medium hover:bg-[rgb(var(--callout-border-rgb))] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!validation.valid || isSaving}
                className="flex-1 py-2 px-4 rounded-lg bg-[rgb(0,192,139)] text-white font-medium hover:bg-[rgb(0,169,125)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSaving ? 'Saving...' : 'Save Password'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
