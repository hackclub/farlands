# Farlands

The platform for Farlands, a [Hack Club](https://hackclub.com) program.

The app is in [`platform/`](platform): Rails 8 and Postgres, with Inertia, React, TypeScript, Vite and Tailwind.

## Development

You need Ruby (see `platform/.ruby-version`), Node 24 and Postgres.

```sh
cd platform
bin/setup
```

That installs dependencies, prepares the database and starts the app at http://localhost:3000.

```sh
bin/rails test
bin/rubocop
npm run check
```
