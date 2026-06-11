# Arenangor Website Explanation for Presentation

## Project Summary

Arenangor is a full-stack sports arena booking website for students and local communities in Jatinangor. The website solves the problem of manual venue booking by providing facility information, transparent prices, online booking, user booking history, and an admin dashboard for operational management.

The website is based on the Arenangor business concept PDF and follows the lecturer template for website planning: background, goals, user analysis, requirements, sitemap, use case, database design, front end, back end, and deliverables.

## Main User Roles

| Role | Purpose |
| --- | --- |
| Guest | Can view the home page, facilities, events, and login/register page |
| Member/User | Can log in, book a facility, and view booking history |
| Admin/Staff | Can view dashboard summaries and manage booking status |

## Website Pages

| Page | Function |
| --- | --- |
| Home / Onboarding | Introduces Arenangor, value proposition, and call-to-action buttons |
| Facilities | Shows all available sports facilities with price, category, and capacity |
| Booking | Lets users choose facility, date, start time, end time, and submit booking |
| Events | Shows community programs, tournaments, promotions, and wellness activities |
| User Dashboard | Shows logged-in user's booking history |
| Admin Dashboard | Shows users, facilities, bookings, revenue, and booking management actions |
| Login/Register | Provides authentication and account creation |

## Front-End Structure

The front end is stored inside the `public` folder.

| File | Responsibility |
| --- | --- |
| `public/index.html` | Main HTML layout, navigation, root app container, footer |
| `public/styles.css` | Responsive UI styling, cards, forms, tables, dashboard layout |
| `public/app.js` | Page rendering, API calls, login/register, booking form, dashboard actions |
| `public/assets/arenangor-hero.png` | Hero image used on the onboarding page |

The interface uses a single-page style with hash routing. For example:

| Route | Rendered View |
| --- | --- |
| `#home` | Home page |
| `#facilities` | Facility catalog |
| `#booking` | Booking form |
| `#events` | Events page |
| `#dashboard` | User dashboard |
| `#admin` | Admin dashboard |
| `#login` | Login/register page |

This keeps the project simple while still showing clear page separation.

## Back-End Structure

The back end is stored inside the `server` folder.

| File | Responsibility |
| --- | --- |
| `server/index.js` | Node.js HTTP server, static file server, API routes, validation, JSON persistence |

The backend uses built-in Node.js modules:

- `http` for creating the server.
- `fs` for reading and writing data.
- `path` for safe file paths.
- `crypto` for password hashing.

No external dependency is required, so the project can run easily on a local computer.

## API Routes

| Method | Route | Function |
| --- | --- | --- |
| GET | `/api/health` | Checks server status |
| GET | `/api/facilities` | Gets all facilities |
| GET | `/api/facilities/:id` | Gets one facility |
| GET | `/api/events` | Gets published events |
| GET | `/api/bookings` | Gets all bookings with user and facility data |
| POST | `/api/register` | Creates a new user account |
| POST | `/api/login` | Authenticates user or admin |
| POST | `/api/bookings` | Creates a new booking |
| PATCH | `/api/bookings/:id` | Updates booking/payment status |
| GET | `/api/admin/summary` | Gets admin dashboard summary |

## Database Structure

For local development, the project uses JSON persistence in:

`data/arenangor-data.json`

For lecturer/database submission, the SQL schema is provided in:

`database/schema.sql`

Main tables:

| Table | Purpose |
| --- | --- |
| `users` | Stores member and admin accounts |
| `facilities` | Stores sport courts, gym, and community space |
| `schedules` | Stores available facility time slots |
| `bookings` | Stores reservations made by users |
| `payments` | Stores payment information for bookings |
| `events` | Stores events, promotions, and community programs |

Main relationships:

```text
users (1) ----< bookings (N)
facilities (1) ----< bookings (N)
facilities (1) ----< schedules (N)
bookings (1) ----< payments (N)
```

## Booking Flow

1. User logs in or registers.
2. User opens the booking page.
3. User chooses a facility.
4. User selects booking date, start time, and end time.
5. System calculates total price from facility price per hour.
6. System checks whether the selected slot is already booked.
7. Booking is saved with `pending` and `unpaid` status.
8. Admin can confirm or cancel the booking from the admin dashboard.

## Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| Member | `member@arenangor.test` | `password` |
| Admin | `admin@arenangor.test` | `password` |

## How to Run

Open a terminal in the project folder and run:

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

## Explanation Script

"This project is Arenangor, a sports arena booking website for students and local communities in Jatinangor. The main problem is that sports venue booking is often manual and facility information is not centralized. The website solves this by showing all facilities, prices, events, and an online booking form.

The front end is built with HTML, CSS, and JavaScript. It contains the home page, facility catalog, booking page, events page, user dashboard, admin dashboard, and authentication page. The front end calls backend API routes using fetch.

The back end is built with Node.js. It serves the website files and provides API routes for facilities, events, users, login, booking creation, booking management, and admin summary. Data is stored in a JSON file for easy local demo, and I also provide an SQL schema to show the real database structure.

There are three actors: guest, member, and admin. Guests can browse information. Members can log in and create bookings. Admins can manage booking status and view operational summaries. The database design includes users, facilities, schedules, bookings, payments, and events."

