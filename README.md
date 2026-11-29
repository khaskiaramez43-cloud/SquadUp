# SquadUp

SquadUp is a community web application that helps people connect through shared hobbies and interests. Users can discover activities, create groups, invite other users, and organize events in one place.

This project was developed as a team mid-project during our Full Stack Development studies.

## Features

- User registration, login, and protected routes.
- Personal profiles with editable information, interests, and profile pictures.
- Dashboard for discovering and creating activities.
- Group management, member invitations, and event scheduling.
- Event calendar and attendance responses.
- Courses page with search, filters, saved courses, and demo enrollment.
- Shop with product filters, favorites, and shopping cart management.
- English and Arabic language support with LTR and RTL layouts.
- Responsive dark-themed interface.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | User interface and components |
| JavaScript | Application logic |
| Vite | Development and build tooling |
| React Router | Navigation and protected routes |
| Supabase | Authentication, PostgreSQL database, and storage |
| i18next / react-i18next | Internationalization |
| Lucide React | Icons |
| CSS | Styling and responsive layouts |

## Getting Started

Make sure Node.js (22.12 or newer) and npm are installed.

Clone the repository and install the dependencies:

```bash
git clone https://github.com/khaskiaramez43-cloud/SquadUp.git
cd SquadUp
npm install
```

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use the public publishable key, not a service-role or secret key. Do not commit the environment file.

The application requires a configured Supabase project with the database tables, authentication settings, row-level security policies, database functions and triggers, and avatar storage bucket used by SquadUp. Environment variables alone will not initialize a new database.

Start the development server:

```bash
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
├── assets/       # Local images and fallback assets
├── components/   # Shared UI, layout, and profile components
├── data/         # Shared hobby data
├── lib/          # Supabase client
├── locales/      # English and Arabic translations
├── pages/        # Application pages
├── styles/       # Page and component styles
├── App.jsx
├── i18n.js
├── main.jsx
└── routes.jsx
```

## Database

The Supabase database includes profiles, activities, activity participants, groups, group members, group invitations, group events, and event responses. Authentication and row-level security are used to control access to user data.

## Current Limitations

The Courses and Shop pages use sample data and local React state. Course enrollment, favorites, and shopping cart changes are not permanently stored in the database. Checkout is a demonstration and does not process real payments.

## Team Project

The project was developed by three Full Stack Development students. Our work covered authentication and profiles, activities and group management, courses and shopping, and the integration of all features into a single application.
