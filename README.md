# Dentist Teeth Extraction Layout Reservation System

Vue 3 + TypeScript + Tailwind CSS app for booking and managing teeth extraction appointments.

## Structure

- **`/`** — Home (for non-users): Login and Register
- **`/login`** — Login (admin or client)
- **`/register`** — Register as client
- **`/doctor`** — Doctor/Admin dashboard and extraction schedule (admin only)
- **`/client`** — Client appointments and book extraction (client or admin)

## Demo credentials

| Role   | Email           | Password   |
|--------|-----------------|------------|
| Admin  | admin@gmail.com | admin123   |
| Client | client@gmail.com| client123  |

## Setup

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
