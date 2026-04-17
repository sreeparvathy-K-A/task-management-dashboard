# Task Management Dashboard

A frontend interview assignment built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- Mock login flow with `localStorage` session state
- Dashboard with responsive task cards and summary stats
- Create, edit, and delete tasks
- Change task status
- Search tasks by title
- Filter tasks by status
- Sort tasks by due date
- Task persistence in `localStorage`
- Dark mode with theme toggle and saved preference

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui

## Setup Steps

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Mock Authentication

- Enter any name on the login page.
- The app stores login state in `localStorage`.
- Logout clears the mock session and returns the user to the login page.

## Design Decisions

- Used the Next.js App Router because it is the current recommended routing approach.
- Kept authentication mock-only and client-side because the assignment does not require a real backend.
- Stored task data in `localStorage` so CRUD changes persist across refreshes without a server.
- Split dashboard UI into reusable task components to keep the code easier to maintain.
- Used task cards instead of a dense data table to keep the layout more approachable on mobile screens.

## Folder Structure

```text
src/
  app/
    dashboard/
    login/
  components/
    tasks/
    ui/
  data/
  lib/
  types/
```

### Folder Notes

- `app/`: route pages and layout
- `components/tasks/`: reusable task-specific UI
- `components/ui/`: shadcn/ui building blocks
- `data/`: starter mock task data
- `types/`: shared TypeScript types
- `lib/`: shared utility helpers

## Screenshorts

### Login Page

![Login Page](./screenshorts/login.png)

### Dashboard Overview

![Dashboard Overview](./screenshorts/Dashboard.png)

### Add Task Modal

![Add Task Modal](./screenshorts/Add-task.png)

### Filtered Task View

![Filtered Task View](./screenshorts/Filter.png)

### Dark Mode

![Dark Mode](./screenshorts/login-darkmode.png)

## Future Improvements

- Add pagination for larger task lists
- Add unit tests for task filtering and CRUD behavior
- Move mock data handling into a small client-side state layer
