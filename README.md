# Portfolio (Strapi + Vite React)

A full-stack portfolio using Strapi (backend CMS) and a Vite + React (frontend) app. Content types include pages, projects, and blog posts. The frontend consumes Strapi APIs for dynamic content.

## Tech Stack
- Backend: Strapi v5, SQLite (dev)
- Frontend: Vite + React, Material UI

## Prerequisites
- Node.js 18+ (v22 tested)
- npm

## Project Structure
- backend/ — Strapi app
- frontend/ — Vite React app

## Setup
### 1) Install dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2) Run development servers
- Start Strapi (backend):
```bash
cd backend
npm run develop
```
- Start Vite (frontend):
```bash
cd frontend
npm run dev
```
Frontend runs on http://localhost:5173 and talks to Strapi at http://localhost:1337.

### 3) Configure CORS (already set)
Backend CORS allows the frontend origin in `backend/config/middlewares.ts`.

## Content Types
### Pages (api::page.page)
- `title` (string)
- `slug` (uid)
- `intro` (string)
- `body` (blocks rich text)
- `heroImage` (media, single)

### Projects (api::project.project)
- `title` (string)
- `summary` (text)
- `url` (string)
- `image` (media, single)

### Blog Posts (api::blog-post.blog-post)
- `title` (string)
- `excerpt` (text)
- `body` (richtext; rendered via markdown)

### Contact Messages (api::contact-message.contact-message)
- `name` (string)
- `email` (email)
- `message` (text)

## Permissions
To allow contact form submissions from the website:
1. Open Strapi Admin → Settings → Users & Permissions → Roles → Public
2. Under `contact-message`, enable `create`
3. Save

## Frontend Configuration
- API base URL: set `VITE_STRAPI_URL` (optional). Defaults to `http://localhost:1337`.
- File: `frontend/src/api/client.js`
  - Normalizes Strapi v4 responses
  - Endpoints used:
    - GET `/api/pages?filters[slug][$eq]=...&populate=*`
    - GET `/api/projects?populate=*`
    - GET `/api/blog-posts?populate=*`
    - POST `/api/contact-messages` (contact form)

## Key UI Features
- Home: full-viewport hero image with overlay text
- About: optional hero image + rich text blocks
- Projects: modern 2-column cards with images
- Blog: markdown rendering including embedded images
- Contact: form posts to Strapi and shows success/error

## Seeding Content
Create content in Strapi Admin:
- Pages: create `home` and `about` slugs, set `heroImage`, `intro`, and `body`
- Projects: add entries with images and URLs
- Blog Posts: add markdown body (images supported)
- Publish entries to make them visible

## Troubleshooting
- 500 errors: ensure backend is running and content types are published
- Images not showing: check `image.url` and use absolute URLs (`http://localhost:1337` prefix)
- Markdown images: blog body is parsed via `react-markdown`
- CORS: confirm origin `http://localhost:5173` is allowed in `backend/config/middlewares.ts`

## Deployment
- Frontend: build with `npm run build` (Vite), deploy to static hosting
- Backend: deploy Strapi to a Node hosting platform; set database + storage
- Update `VITE_STRAPI_URL` to point to the deployed backend

## License
Private project. All rights reserved.
