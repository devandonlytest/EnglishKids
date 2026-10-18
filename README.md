# EduForKids — English (Joyful English Platform for Kids)

A modern, child-friendly English-learning platform for children (ages 6–11, Primary School Grades 1–5), built with Next.js, Node.js, MySQL, Prisma, and the TasteSkill design system.

## Features
- **TasteSkill Design System**: Child-friendly typography (`Outfit`, `Fredoka`, `Quicksand`), tactile spring physics, vibrant child-friendly color palettes, and zero AI-slop templates.
- **Interactive Phonics Soundboard**: Interactive audio pronunciation for vocabulary and phonics.
- **Curriculum Engine**: Structured Grades 1–5, units, stories, vocabulary cards with IPA, and grammar points.
- **Safe Gamified Quiz Engine**: Server-side grading with strict student data isolation (answer keys are NEVER sent to the browser). Star rewards (1–3 stars) and celebratory confetti!
- **AI Integration**: Google Gemini API integration generating draft lessons and exercise sets strictly into `DRAFT` status for teacher/admin review before publishing.
- **Authentication & RBAC**: Secure HTTP-only cookies with signed JWT tokens (`ADMIN`, `TEACHER`, `PARENT`, `STUDENT`).
- **MySQL Database**: High-performance MySQL storage managed via Prisma ORM.
- **Vercel Deployment Ready**: Built-in `vercel.json` and optimized build pipeline for 1-click Vercel deployments.

## Quick Start (Local Development)

### 1. Prerequisites
- Node.js LTS (v20+ or v22+)
- MySQL Server 8.0+ running locally (or hosted via PlanetScale/Railway/Aiven)

### 2. Configure Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update your MySQL credentials and JWT secret in `.env`:
```env
DATABASE_URL="mysql://root:password@localhost:3306/eduforkids_english"
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
GEMINI_API_KEY="your-gemini-api-key"
```

### 3. Setup Database
```bash
# Generate Prisma Client
npm run db:generate

# Push or migrate schema to MySQL
npm run db:push

# Seed grades 1-5, English curriculum, sample lessons, and default users
npm run db:seed
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing & Validation
```bash
# Run unit tests
npm test

# Run linter
npm run lint

# Validate Prisma schema
npm run db:validate
```

## Deploying to Vercel
1. Push your repository to GitHub / GitLab.
2. Import the project into Vercel Dashboard.
3. Configure the following Environment Variables in Vercel:
   - `DATABASE_URL`: Hosted MySQL connection string (e.g. PlanetScale, Aiven, Railway, AWS RDS Proxy)
   - `JWT_SECRET`: Secure random 32+ character string
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - `NEXT_PUBLIC_APP_URL`: Your Vercel production domain (`https://your-app.vercel.app`)
4. Click **Deploy**. Vercel will automatically run `prisma generate && next build` and deploy your app.
