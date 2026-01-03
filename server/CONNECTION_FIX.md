# Fix Supabase Connection - Step by Step

## The Problem
The direct connection URL (`db.dvnkhjaqlcgjaezqgwrr.supabase.co`) cannot be resolved (ENOTFOUND error).

## Solution: Use Connection Pooling URL

### Step 1: Get the Correct Connection String from Supabase

1. Go to: https://app.supabase.com
2. Select your project
3. Go to **Settings** → **Database**
4. Scroll down to **Connection string** section
5. Select **Connection pooling** tab (NOT "URI" tab)
6. Select **Session mode** (recommended)
7. Copy the connection string - it will look like:
   ```
   postgresql://postgres.dvnkhjaqlcgjaezqgwrr:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```

### Step 2: Update Your .env File

Replace the `DATABASE_URL` in `server/.env` with the connection pooling URL you copied.

**Important:** 
- Use the **Connection pooling** URL, NOT the direct connection URL
- The port should be **6543** (not 5432)
- The hostname will be `aws-0-[REGION].pooler.supabase.com` (not `db.xxx.supabase.co`)

### Step 3: Verify Your Project is Active

- Make sure your Supabase project is **not paused**
- If paused, resume it from the Supabase dashboard

### Step 4: Check IP Restrictions (if still failing)

- Go to **Settings** → **Database** → **Connection pooling**
- Check if there are IP restrictions
- For development, you may need to allow your IP or disable restrictions temporarily

### Step 5: Restart Server

After updating `.env`, restart your server:
```bash
cd server
npm run dev
```

You should see:
```
✅ Successfully connected to PostgreSQL (Supabase)
📊 Database connection pool ready
```

## Common Regions
- `ap-south-1` (Asia Pacific - Mumbai)
- `us-east-1` (US East)
- `eu-west-1` (Europe)
- `ap-southeast-1` (Singapore)

Your region might be different - get it from the Supabase dashboard!

