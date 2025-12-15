# Fellowship Follow-up System

A modern web application for managing student fellowship members and sending automated follow-up emails. Built with Next.js 14, Supabase, and Resend.

## Features

- 🔐 **Secure Authentication** - Admin login/signup with Supabase Auth
- 👥 **Member Management** - Add, edit, delete, and import members via CSV
- 📧 **Email Campaigns** - Compose and send personalized emails to all members
- ⏰ **Scheduled Emails** - Automatic twice-weekly follow-up emails
- 📊 **Dashboard** - Overview of members, active subscribers, and email history
- 🚫 **Unsubscribe** - One-click unsubscribe for members

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, RLS)
- **Email**: Resend
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Supabase account
- Resend account

### 1. Clone and Install

```bash
cd task
pnpm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `supabase/schema.sql`
3. Copy your project URL and anon key from Project Settings > API

### 3. Set Up Resend

1. Create an account at [resend.com](https://resend.com)
2. Create an API key
3. (Optional) Verify your domain for production use

### 4. Configure Environment Variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
RESEND_API_KEY=your_resend_api_key
CRON_SECRET=your_secure_random_string
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Login and signup pages
│   ├── (dashboard)/      # Protected admin dashboard
│   │   ├── dashboard/    # Main dashboard page
│   │   ├── members/      # Member management
│   │   └── emails/       # Email composition and history
│   ├── api/
│   │   ├── cron/         # Scheduled email endpoint
│   │   └── unsubscribe/  # Unsubscribe API
│   ├── auth/callback/    # OAuth callback handler
│   └── unsubscribe/      # Public unsubscribe page
├── actions/              # Server actions
├── components/           # React components
├── lib/
│   ├── email/            # Email service utilities
│   └── supabase/         # Supabase client utilities
└── types/                # TypeScript types
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add all environment variables
4. Deploy!

The cron job for scheduled emails is configured in `vercel.json` to run at 9 AM UTC on Tuesdays and Fridays.

### Manual Cron Testing

Test the cron endpoint locally:

```bash
curl -X GET http://localhost:3000/api/cron/send-emails \
  -H "Authorization: Bearer your_cron_secret"
```

## Email Configuration

By default, emails are sent from `Fellowship <noreply@yourdomain.com>`. To use your own domain:

1. Verify your domain in Resend
2. Update the `from` address in `src/lib/email/resend.ts`

## Security

- Row-Level Security (RLS) is enabled on all database tables
- Protected routes are secured via middleware
- Cron endpoints require Bearer token authentication
- All sensitive keys are stored in environment variables

## License

MIT
