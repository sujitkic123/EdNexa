# EdNexa — Career Guidance & Career Map Platform

EdNexa is a modern career guidance and career mapping platform designed to help students discover the right career path, explore career opportunities, understand required skills, and follow clear step-by-step career roadmaps.

The platform aims to make career planning simpler and more accessible for school students, college students, graduates, and young professionals.

## Features

* Career Map for Students
* Career Path Exploration
* Career Guidance
* Career Roadmaps
* Courses & Skill Development
* Career Options After 10th
* Career Options After 12th
* College & Graduate Career Guidance
* Personalised Career Recommendations
* Student-Friendly Dashboard
* Responsive Design
* SEO Optimised Pages

## Tech Stack

This project is built using:

* Next.js
* React
* TypeScript
* Tailwind CSS
* Lucide React
* Next.js App Router
* Next Font with Geist

## Getting Started

First, install the project dependencies:

```bash
npm install
```

Then start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

The application will automatically reload when you make changes to the source files.

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   │
│   ├── about/
│   ├── career-map/
│   ├── career-paths/
│   ├── courses/
│   ├── contact/
│   ├── login/
│   └── register/
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── home/
│   │   └── HeroSection.tsx
│   │
│   └── ui/
│
└── lib/
```

The exact structure can be extended as the platform grows.

## Main Pages

### Home

Introduces EdNexa and helps students begin their career discovery journey.

### Career Map

Provides students with a structured path from their current education level to their career goal.

### Career Paths

Allows students to explore different career opportunities across fields such as:

* Engineering
* Medical & Healthcare
* Technology
* Management
* Government
* Design & Creative Careers
* Law
* Finance
* Education
* Entrepreneurship

### Courses

Helps students discover courses and skills relevant to their chosen career.

### Career Guidance

Provides resources and guidance to help students make better education and career decisions.

## Career Journey

EdNexa follows a simple career discovery process:

```text
Tell Us About Yourself
        ↓
Discover Career Options
        ↓
Choose Your Career Goal
        ↓
Get Your Career Map
        ↓
Understand Education Requirements
        ↓
Learn Required Skills
        ↓
Follow Your Roadmap
        ↓
Build Your Career
```

## SEO

The project uses the Next.js Metadata API for search engine optimisation.

SEO configuration includes:

* Page titles
* Meta descriptions
* Canonical URLs
* Open Graph metadata
* Twitter metadata
* Search engine indexing configuration
* Social sharing images
* Page-specific metadata

Each important page should have its own unique title and description.

## Environment Variables

Create a `.env.local` file in the project root when environment variables are required.

Example:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Do not commit sensitive environment variables or API keys to Git.

## Available Scripts

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

Run linting:

```bash
npm run lint
```

## Production Build

Before deployment, verify that the project builds successfully:

```bash
npm run build
```

Then run the production version locally if required:

```bash
npm run start
```

## Deployment

EdNexa can be deployed on platforms that support Next.js applications, including Vercel or a custom Node.js server.

Make sure all production environment variables are configured before deployment.

## Responsive Design

The platform is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile

## Security

When adding authentication, APIs, payments, or student information:

* Keep secrets on the server
* Never expose private API keys in client-side code
* Validate user input
* Protect authenticated routes
* Implement role-based access where required
* Use secure authentication and session management
* Keep dependencies updated

## Roadmap

Planned platform capabilities can include:

* Student Registration & Login
* Student Profile
* Career Assessment
* Personalised Career Recommendations
* Career Roadmap Generator
* Course Recommendations
* College Recommendations
* Skills Recommendations
* Career Counselling
* Student Dashboard
* Progress Tracking
* AI Career Assistant
* Admin Dashboard

## Contributing

When contributing to the project:

1. Create a new branch.
2. Make your changes.
3. Test the application.
4. Run the production build.
5. Submit your changes for review.

## About EdNexa

EdNexa helps students move from career confusion to career clarity by providing structured career information, guidance, skills, courses, and actionable career roadmaps.

**EdNexa — Discover. Decide. Build Your Future.**
