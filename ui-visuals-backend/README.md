# UI Visuals Backend

Production-ready Express + MongoDB (Mongoose) REST API in TypeScript for the **UI Visuals** community website.

## Tech Stack

- **Runtime & Framework:** Node.js, Express, TypeScript (`tsx` for dev, `tsc` for build)
- **Database:** MongoDB + Mongoose (MongoDB Atlas ready via `MONGODB_URI`)
- **Validation & Security:** `zod`, `cors`, `helmet`, `morgan`, `dotenv`, centralized error handling
- **Authentication:** JWT-based admin auth (`bcryptjs` + `jsonwebtoken`) protecting all write routes (`POST`, `PATCH`, `DELETE`)
- **Image Uploads:** `multer` (memory storage) + Cloudinary (`POST /api/uploads`)

## Folder Structure

```text
src/
├── config/          # Env validation, MongoDB connection, Cloudinary upload helper
├── controllers/     # Route handlers
├── middleware/      # Auth, validation, upload, asyncHandler, errorHandler
├── models/          # Mongoose schemas (Blog, Event, Alumni, Person, Testimonial, User)
├── routes/          # Express routers mounted under /api
├── seed/            # Idempotent seed script (`npm run seed`)
├── validators/      # Zod request schemas
├── app.ts           # Express app setup
└── server.ts        # Server bootstrap & graceful shutdown
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Configure your `.env` values:
   - `PORT` (default `5000`)
   - `NODE_ENV` (`development` | `production` | `test`)
   - `CORS_ORIGIN` (comma-separated allowed origins, e.g. `http://localhost:3000`)
   - `MONGODB_URI` (MongoDB Atlas or local MongoDB connection string)
   - `JWT_SECRET` (minimum 8 characters; use a strong random secret in production)
   - `JWT_EXPIRES_IN` (default `7d`)
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD` (used by `npm run seed`)
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER` (optional until using `POST /api/uploads`)

4. Seed the database (idempotent):
   ```bash
   npm run seed
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Build & run in production:
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

All routes are prefixed with `/api`. `GET` endpoints are public; `POST`, `PATCH`, and `DELETE` endpoints require `Authorization: Bearer <token>`.

### Health
- `GET /api/health`
  ```json
  { "status": "ok", "db": "connected" }
  ```

### Auth
- `POST /api/auth/login` — Body: `{ "email": "admin@uivisuals.org", "password": "..." }`
  ```json
  {
    "token": "<jwt>",
    "user": { "id": "...", "email": "admin@uivisuals.org", "role": "admin" }
  }
  ```
- `GET /api/auth/me` (Admin) — Returns `{ "user": { "id": "...", "email": "...", "role": "admin" } }`

### Blogs (`/api/blogs`)
- `GET /api/blogs?category=Community&search=visuals`
- `GET /api/blogs/:id` — Lookup by slug `id` (e.g. `five-years-leading-through-visuals`)
- `POST /api/blogs` (Admin)
- `PATCH /api/blogs/:id` (Admin)
- `DELETE /api/blogs/:id` (Admin)

### Events (`/api/events`)
- `GET /api/events?category=Competitions&featured=true`
- `GET /api/events/:id` — Lookup by slug `id` (e.g. `designxplore`)
- `POST /api/events` (Admin)
- `PATCH /api/events/:id` (Admin)
- `DELETE /api/events/:id` (Admin)

### Alumni (`/api/alumni`)
- `GET /api/alumni?featured=true` (sorted by `order` asc)
- `POST /api/alumni` (Admin)
- `PATCH /api/alumni/:id` (Admin)
- `DELETE /api/alumni/:id` (Admin)

### People (`/api/people`)
- `GET /api/people?group=circle_lead` (sorted by `order` asc)
- `POST /api/people` (Admin)
- `PATCH /api/people/:id` (Admin)
- `DELETE /api/people/:id` (Admin)

### Testimonials (`/api/testimonials`)
- `GET /api/testimonials` (sorted by `order` asc)
- `POST /api/testimonials` (Admin)
- `PATCH /api/testimonials/:id` (Admin)
- `DELETE /api/testimonials/:id` (Admin)

### Uploads (`/api/uploads`)
- `POST /api/uploads` (Admin) — `multipart/form-data` with field `image` (max 5 MB; JPEG, PNG, WebP, GIF, SVG).
  ```json
  { "url": "https://res.cloudinary.com/.../image/upload/.../photo.jpg" }
  ```

## Deployment (Render / Railway + MongoDB Atlas)

1. **MongoDB Atlas:** Create a cluster, add a database user, allow network access (`0.0.0.0/0` for Render/Railway or specific outbound IPs), and copy the `MONGODB_URI`.
2. **Render / Railway:**
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment Variables:** Set `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN` (your Next.js production URL), and Cloudinary credentials.
3. Run `npm run seed` once against your production `MONGODB_URI` (or via a one-off job) to create the initial admin account and sample data.
