# Farlands

The platform for Farlands, a Hack Club program. Participants sign in with Hack Club Auth, create projects, and log hours through Hackatime.

Always write "Hack Club" as two capitalised words.

## Layout

The Rails app lives in `platform/`. Run every command from there. The repo root holds only this file, the README and `.github/`.

```
platform/
  app/frontend/
    entrypoints/   Vite entrypoints (inertia.tsx, application.css)
    pages/         Inertia pages, one folder per controller (Landing/Index.tsx)
    components/
    layouts/
    lib/
    types/
    assets/
  app/policies/    Pundit
  app/jobs/        Solid Queue
```

## Stack

- Rails 8, Postgres
- Inertia with React and TypeScript, built by Vite
- Tailwind
- Pundit for permissions, Solid Queue for jobs
- One app. No separate API and front end.

Write idiomatic Rails.

## Commands

```sh
cd platform
bin/setup --skip-server   # bundle, npm install, db:prepare
bin/dev                   # Rails on :3000, Vite on :3036
bin/rails test
bin/rubocop
npm run check             # TypeScript
docker build -t farlands .
```

## Configuration

- No secrets in the repo. There is no `credentials.yml.enc`; all configuration comes from environment variables.
- Production needs `SECRET_KEY_BASE` and `DATABASE_URL`.
- Production uses one database. Solid Queue, Solid Cache and Solid Cable tables live in the primary database through ordinary migrations, and Solid Queue runs inside Puma (`SOLID_QUEUE_IN_PUMA=1` in the Dockerfile).
- The Dockerfile in `platform/` installs Node, builds the Vite assets and exposes port 80.

## Conventions

- Verify changes by running the tests or the app before calling them done.
- Pixel art renders crisp: integer scaling only, no smoothing.
- All art in this repo is original. Never add third-party game textures, logos, fonts or music.
