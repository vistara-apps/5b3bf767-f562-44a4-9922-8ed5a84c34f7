# LikeLoot - Base Mini App

A Farcaster Frame that allows users to tip creators with a simple 'like' action, turning passive engagement into direct revenue.

## Features

- **Like-to-Tip Conversion**: Turn every like into a micro-tip
- **Creator-Set Tip Amounts**: Creators control their monetization strategy  
- **On-Chain Transaction Display**: Real-time confirmation and transparency

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base network, OnchainKit, wagmi, viem
- **Backend**: Supabase for data storage
- **Frame Integration**: Neynar API for Farcaster

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Fill in your API keys in `.env.local`:
   - Get OnchainKit API key from Coinbase Developer Platform
   - Get Neynar API key from Neynar Dashboard
   - Set up Supabase project and get URL + anon key

5. Start the development server:
   ```bash
   npm run dev
   ```

## Database Setup

Create the following tables in Supabase:

### creator_settings
```sql
CREATE TABLE creator_settings (
  fid bigint PRIMARY KEY,
  default_tip_amount text NOT NULL DEFAULT '0.01',
  default_tip_token text NOT NULL DEFAULT 'ETH'
);
```

### tips
```sql
CREATE TABLE tips (
  tip_id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  cast_hash text NOT NULL,
  from_fid bigint NOT NULL,
  to_fid bigint NOT NULL,
  amount text NOT NULL,
  token text NOT NULL,
  transaction_hash text NOT NULL,
  timestamp timestamp with time zone DEFAULT now()
);
```

### users
```sql
CREATE TABLE users (
  fid bigint PRIMARY KEY,
  username text NOT NULL,
  display_name text NOT NULL,
  profile_picture_url text
);
```

## Frame Integration

The app provides Farcaster Frame endpoints at:
- `/api/frame` - Main frame handler
- `/api/frame/image` - Dynamic frame images

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License
