# NEAR Secure Password Manager

A decentralized, end-to-end encrypted password manager built on NEAR Protocol using `near-fastkv-encrypted`.

## 🔐 Security Features

- **End-to-End Encryption**: AES-256-GCM encryption ensures your passwords are encrypted before leaving your device
- **Decentralized Storage**: Powered by NEAR Protocol - no central server to hack or compromise
- **TEE Key Wrapping**: OutLayer Trusted Execution Environment protects your encryption keys
- **Zero Knowledge**: We never see your plaintext passwords - only you can decrypt them
- **NEAR Wallet Auth**: Sign in securely with your NEAR wallet - no passwords to remember

## 🏗️ Architecture

### Security Model

| Party | Sees Plaintext? | Sees Ciphertext? | Sees Keys? |
|-------|----------------|------------------|------------|
| Your Device | ✓ Yes | ✓ Yes | ✓ Yes |
| Storage Server | ✗ No | ✓ Yes | ✗ No (wrapped) |
| TEE (OutLayer) | ✗ No | ✗ No | ✓ Yes (unwraps only) |
| Network | ✗ No | ✓ Yes (encrypted) | ✗ No |

## 📦 Installation

```bash
# Install dependencies
bun install

# Copy environment variables
cp .env.example .env

# Update .env with your configuration
```

## 🚀 Usage

### Development

```bash
# Start development server
bun run dev
```

### Production Build

```bash
# Build for production
bun run build

# Deploy to Cloudflare Pages
bun run deploy
```

## 🔧 Configuration

### Environment Variables

```bash
# NEAR Configuration
VITE_NEAR_CONTRACT_ID=your-contract.testnet
VITE_NEAR_NETWORK=testnet

# FastKV Configuration
VITE_FASTKV_API_URL=https://near.garden
VITE_OUTLAYER_CONTRACT=outlayer.near

# Better Auth Configuration
VITE_BETTER_AUTH_URL=http://localhost:3000
VITE_BETTER_AUTH_SECRET=your-secret-key-here-change-in-production

# Application Configuration
VITE_APP_NAME=NEAR Password Manager
VITE_APP_URL=http://localhost:5173

# Security Configuration
VITE_PRODUCTION=false
VITE_RATE_LIMIT=60
```

## 📁 Project Structure

```
src/
├── components/
│   └── PasswordManager.tsx      # Main password manager UI
├── hooks/
│   ├── useNearWallet.ts         # NEAR wallet authentication
│   └── usePasswordManager.ts    # Password manager hook
├── lib/
│   ├── password-manager.ts      # Core encryption & storage logic
│   └── auth.ts                  # Authentication utilities
├── db/
│   ├── schema.ts                # Database schema
│   └── index.ts                 # Database connection
├── pages/
│   └── home.tsx                 # Landing page
└── routes/
    ├── index.tsx                # Home route
    └── app.tsx                  # Password manager app route
```

## 🔒 Security Best Practices

### For Users

1. **Never share your NEAR wallet private key**
2. **Use a hardware wallet for additional security**
3. **Enable two-factor authentication on your NEAR wallet**
4. **Only access the password manager from trusted devices**
5. **Keep your browser and OS updated**

### For Developers

1. **Always use HTTPS in production**
2. **Enable all security headers** (CSP, HSTS, X-Frame-Options, etc.)
3. **Never log plaintext passwords**
4. **Implement rate limiting** to prevent brute force attacks
5. **Regularly update dependencies** for security patches
6. **Use environment variables** for sensitive configuration

## 🧪 Testing

```bash
# Run E2E tests
bun run test:e2e

# Run E2E tests with UI
bun run test:e2e:ui
```

## 📝 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 🆘 Support

- GitHub Issues: [Create an issue](https://github.com/your-org/near-password-manager/issues)
- Documentation: [near-fastkv-encrypted](https://www.npmjs.com/package/near-fastkv-encrypted)

## ⚠️ Important Security Notes

1. **Your passwords are only as secure as your NEAR wallet**
   - If someone gains access to your NEAR wallet, they can access your passwords
   - Use a hardware wallet for best security

2. **Client-side encryption is not foolproof**
   - Malware on your device could potentially steal passwords
   - Only use on trusted devices

3. **Backup your data**
   - While passwords are stored on NEAR blockchain, always keep backups
   - Consider exporting passwords periodically

4. **TEE availability**
   - The OutLayer TEE must be available for encryption/decryption
   - Plan for service availability

## 🙏 Acknowledgments

- [near-fastkv-encrypted](https://www.npmjs.com/package/near-fastkv-encrypted) - End-to-end encrypted storage for NEAR
- [Better Auth](https://better-auth.com) - Authentication library
- [NEAR Protocol](https://near.org) - Blockchain platform
