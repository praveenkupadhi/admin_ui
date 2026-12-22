# Admin UI

A React application for searching, paging, editing, and deleting member records.

## Requirements

- Node.js 22
- Yarn Classic (1.x), as the repository includes `yarn.lock`

## Install and run

```sh
yarn install
yarn start
```

The development server opens the app at `http://localhost:3000`.

## Available commands

- `yarn start` — start the development server
- `yarn build` — create a production build in `build/`
- `yarn test` — run the Create React App test runner

## Project layout

```text
src/
  features/members/  Member list, edit page, and action icons
  store/             Redux actions, reducer, and store
  Router.jsx         Application routes
```

Member records are loaded from the Geektrust admin UI dataset when the app first opens.
