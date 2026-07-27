# Waypoint — Bus & Car Booking Frontend

A React (Vite) frontend for the Bus & Car Booking System Spring Boot backend.

## Design

Theme: **departure board + ticket stub**. Search results render as a split-flap
departure board; every confirmed booking renders as a torn ticket stub with a
mono-spaced booking number, echoing the physical tickets the product replaces.

- Colors: navy `#14213D`, warm paper `#FBF7F0`, amber `#F4A300`, teal `#0F6466`
- Type: Archivo Black (display), Inter (body), IBM Plex Mono (booking codes, times, fares)

## Setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Point it at your backend

Edit `.env` (or create `.env.local`) and set:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

Change the host/port if your Spring Boot backend runs elsewhere. Make sure
the backend's CORS configuration allows requests from `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

## What's included

- **Auth**: separate login/register flows for travellers (`ROLE_USER`) and
  operators (`ROLE_ADMIN`), JWT stored in `localStorage`, attached to every
  request via an Axios interceptor.
- **Search & booking**: bus search (boarding point, drop point, date,
  passenger count) and car search (pickup/drop location), each with a
  dedicated booking flow that collects passenger/traveller details.
- **Payment**: choose UPI / Credit Card / Debit Card / Net Banking, calls the
  payments API, then shows the ticket.
- **My Bookings**: filter by status (confirmed/completed/cancelled/pending),
  cancel a confirmed booking, view any ticket by booking number.
- **Operator Console** (`/admin`): manage buses (add/edit/delete, update seat
  availability), manage cars (add/edit/delete), and the passenger dashboard
  (today's / upcoming / completed trips, search by date or booking number).

## API mapping

Every call in `src/api/*.js` maps directly to the backend's documented
endpoints (`/api/auth/**`, `/api/buses/**`, `/api/cars/**`,
`/api/bookings/**`, `/api/payments/**`, `/api/admin/passengers/**`) — see the
backend's own README for full endpoint docs.

## Notes

- No UI framework/Tailwind dependency — styling is a single hand-rolled
  design-token stylesheet at `src/styles/global.css`, so there's nothing extra
  to install.
- Booking flows pass the selected bus/car via React Router route state, so
  users need to go through search results before booking (this mirrors the
  backend's read endpoints, which are public, but booking/payment endpoints
  require a logged-in traveller).
