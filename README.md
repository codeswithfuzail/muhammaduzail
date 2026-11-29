# Muhammad Fuzail — Portfolio

A responsive, single-page portfolio built with Next.js App Router and JavaScript. It presents Muhammad Fuzail’s profile, learning, education, personal project, and contact information with alternating light and dark section styles.

## Features

- Responsive portfolio with accessible navigation, motion effects, and reduced-motion support.
- Approved MF monogram, animated introduction, profile photo, personal introduction video, and downloadable resume.
- Sections for about, skills, completed learning journey, education, early professional journey, future learning goals, projects, and contact.
- Contact messages are validated and stored directly in MongoDB Atlas with honeypot and rate-limit protection. No email verification is required.

## Technologies

- Next.js 16 App Router and React 19
- JavaScript and JSX
- Tailwind CSS 4 with the portfolio design system in `app/globals.css`
- Framer Motion
- MongoDB Node.js driver
- ESLint

## Setup

Install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env.local` and set the MongoDB values. Keep `.env.local` private; it is ignored by Git. The contact form saves submitted messages to MongoDB Atlas.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact message storage

Set these server-only values in `.env.local` and in the deployment environment:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Private MongoDB connection URI. |
| `MONGODB_DB` | Optional database name; otherwise the URI’s database is used. |
| `CONTACT_MAX_ATTEMPTS_PER_IP_PER_HOUR` | Maximum submissions per source IP in an hour; defaults to 8. |
| `CONTACT_SUBMISSION_COOLDOWN_SECONDS` | Per-IP and per-email submission cooldown; defaults to 45 seconds. |

The contact API validates and trims inputs on the server, uses a hidden honeypot, and rate-limits by source IP and normalized email. Each valid submission is inserted directly into MongoDB’s `contact_messages` collection with a `createdAt` timestamp. The application creates indexes for message lookup and rate-limit expiry. Configure network access in MongoDB Atlas so the deployment can reach the cluster; keep the database user limited to this portfolio database.

Do not put database credentials in source files, client components, documentation, or public environment variables.

## Common commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Check JavaScript and JSX with ESLint. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build; run `npm run build` first. |

## Deployment

Deploy with the Next.js framework preset. Add the MongoDB environment values in the hosting provider for each environment. Keep all credentials server-side.
