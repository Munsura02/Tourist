// Database connection configuration for Supabase
const { Pool } = require("pg");
require("dotenv").config();

// Validate DATABASE_URL exists
if (!process.env.DATABASE_URL) {
  console.error("❌ DATABASE_URL is not set in environment variables");
  console.error("Please create a .env file in the server directory with DATABASE_URL");
  process.exit(1);
}

// Create connection pool with Supabase configuration
// Supabase ALWAYS requires SSL, even in development
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // Supabase uses self-signed certificates
  },
  // Connection pool settings
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 10000, // Increased to 10 seconds for Supabase connection pooling
  query_timeout: 30000, // Query timeout
  statement_timeout: 30000, // Statement timeout
});

// Handle connection errors
pool.on("error", (err) => {
  console.error("❌ Unexpected error on idle PostgreSQL client:", err);
  console.error("Error details:", {
    code: err.code,
    message: err.message,
    stack: err.stack
  });
});

// Test database connection on startup
const testConnection = async () => {
  try {
    console.log("🔄 Attempting to connect to Supabase...");
    const client = await pool.connect();
    console.log("✅ Successfully connected to PostgreSQL (Supabase)");
    console.log("📊 Database connection pool ready");
    
    // Test a simple query
    const result = await client.query('SELECT NOW()');
    console.log("✅ Database query test successful");
    client.release();
  } catch (err) {
    console.error("❌ Failed to connect to PostgreSQL database:");
    console.error("Error code:", err.code || "N/A");
    console.error("Error message:", err.message);
    
    if (err.message.includes("timeout")) {
      console.error("\n⏱️ Connection timeout - Possible causes:");
      console.error("1. Your IP address may be blocked - Check Supabase Settings > Database > Connection pooling");
      console.error("2. Network firewall blocking the connection");
      console.error("3. Supabase project may be paused - Check your Supabase dashboard");
    } else if (err.message.includes("password") || err.message.includes("authentication")) {
      console.error("\n🔐 Authentication failed - Check your password in DATABASE_URL");
    } else if (err.message.includes("ENOTFOUND")) {
      console.error("\n🌐 DNS resolution failed - Check your hostname in DATABASE_URL");
    }
    
    console.error("\n💡 Troubleshooting tips:");
    console.error("1. Verify DATABASE_URL in .env file is correct");
    console.error("2. Check Supabase Dashboard > Settings > Database > Connection pooling");
    console.error("3. Ensure your IP is allowed (or disable IP restrictions temporarily)");
    console.error("4. Verify your Supabase project is active (not paused)");
    console.error("5. Try the connection string from Supabase dashboard again");
    process.exit(1);
  }
};

// Test connection when module loads
testConnection();

module.exports = pool;