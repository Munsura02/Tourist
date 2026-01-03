# GlobeTrotter – Personalized Travel Planning Platform

A full-stack web application for planning personalized travel itineraries with budget tracking, city management, and activity planning.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Charts**: Chart.js + react-chartjs-2

## Project Structure

```
Travel project/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/         # Page components
│   │   └── ...
│   └── package.json
├── server/                # Express backend
│   ├── config/           # Database config
│   ├── middleware/        # Auth middleware
│   ├── routes/           # API routes
│   └── server.js
└── database/             # SQL files
    ├── schema.sql        # Database schema
    └── seed.sql          # Sample data
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE globetrotter;
```

2. Run the schema:
```bash
psql -U postgres -d globetrotter -f database/schema.sql
```

3. (Optional) Seed sample data:
```bash
psql -U postgres -d globetrotter -f database/seed.sql
```

### 2. Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=globetrotter
DB_USER=postgres
DB_PASSWORD=your_password_here
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

5. Start the server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### 3. Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Database Schema

The application uses a normalized relational database with the following tables:

- **users**: User accounts and authentication
- **trips**: User's travel trips
- **cities**: Master list of available cities
- **trip_cities**: Junction table linking trips to cities (many-to-many)
- **activities**: Master list of activities
- **trip_activities**: Junction table linking trips to activities

All tables include proper foreign key relationships and indexes for performance.

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

## Current Status

✅ **Completed Modules:**
- Project structure setup
- Database schema with all tables
- Backend Express server with database connection
- JWT Authentication (Signup, Login, Protected routes)
- React frontend with Tailwind CSS
- Login & Signup pages
- Dashboard page (basic)

🚧 **In Progress:**
- Additional modules will be built one at a time

## Assumptions & Constraints

Due to hackathon time constraints:

1. **Password Security**: Using bcryptjs for password hashing (10 salt rounds)
2. **JWT Expiry**: Default 7 days (configurable via .env)
3. **Error Handling**: Basic error handling implemented
4. **Validation**: Client-side and basic server-side validation
5. **Sample Data**: Seed file includes sample cities and activities for quick testing
6. **Public Slugs**: For shared itineraries, using simple unique slugs (UUIDs can be added later)

## Development Notes

- The application follows a modular structure for easy expansion
- All API routes are prefixed with `/api`
- Frontend uses React Router for navigation
- Tailwind CSS is configured with a custom primary color palette
- Authentication state is managed via React Context

## Next Steps

The following modules are planned:
- Create Trip functionality
- My Trips listing
- Itinerary Builder
- City Search
- Activity Search
- Budget & Cost Breakdown
- Shared Itinerary (public URLs)

---

**Note**: This is an MVP built for hackathon demonstration. Production deployment would require additional security measures, error handling, and testing.

