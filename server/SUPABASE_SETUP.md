# Supabase Database Setup Guide

## Step 1: Get Your Supabase Connection String

1. Go to your Supabase project dashboard: https://app.supabase.com
2. Navigate to **Settings** → **Database**
3. Scroll down to **Connection string** section
4. Select **URI** tab
5. Copy the connection string (it looks like):
   ```
   postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```
   OR for direct connection:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```

## Step 2: Create .env File

Create a file named `.env` in the `server/` directory with the following content:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Supabase Database Connection
# Replace [YOUR-PASSWORD] with your actual Supabase database password
# Replace [PROJECT-REF] with your Supabase project reference
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres

# JWT Secret (generate a random string)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
```

## Step 3: Important Notes

- **Password**: Use your Supabase database password (NOT your Supabase account password)
- **Connection Pooling**: For production, use the pooler connection string (port 6543)
- **Direct Connection**: For development, you can use direct connection (port 5432)
- **SSL**: The code automatically handles SSL for Supabase connections

## Step 4: Run Database Schema

After setting up the connection, run the schema:

```bash
# Using psql (if you have PostgreSQL client installed)
psql "postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres" -f ../database/schema.sql

# Or use Supabase SQL Editor:
# 1. Go to SQL Editor in Supabase dashboard
# 2. Copy contents of database/schema.sql
# 3. Paste and run
```

## Troubleshooting

### ECONNREFUSED Error
- Check that DATABASE_URL is correct
- Verify your Supabase project is active
- Check that your IP is allowed (if using connection pooling)
- Try using direct connection instead of pooler

### Authentication Failed
- Verify your database password is correct
- Check that you're using the database password, not account password

### SSL Error
- The code handles SSL automatically for Supabase
- If issues persist, check Supabase project settings

