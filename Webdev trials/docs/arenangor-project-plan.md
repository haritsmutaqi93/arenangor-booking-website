# Arenangor Website Development Plan

## 1. Project Information

Project name: Arenangor Sports Arena Booking Website

Description: A full-stack booking website for Arenangor, a student-friendly sports and community center in Jatinangor. The website helps users explore facilities, check schedules, book arenas, view events, and manage their bookings. Admins can manage facilities, schedules, bookings, users, payments, and reports.

Developer:

| Name | Role |
| --- | --- |
| Seno Harits Razi Arkan | Front-End Developer, Back-End Developer, UI/UX, Database Designer |

## 2. Background

Arenangor is designed as an all-in-one sports and community center for students and local communities in Jatinangor. The area has many students and young professionals, but affordable, modern, and integrated sports facilities are still limited.

Problem:

| Current Problem | Impact |
| --- | --- |
| Sports venues are spread across different locations | Users spend more time searching and comparing venues |
| Booking is often done manually through chat or walk-in | Double booking and unclear availability can happen |
| Students need affordable and flexible sports facilities | Users need transparent pricing and easy schedules |
| Communities need places for events, leagues, and hangouts | Event information and registration need better organization |

Solution:

| Website Solution | Benefit |
| --- | --- |
| Online facility catalog | Users can compare courts and facilities easily |
| Booking system with date and time slots | Reduces manual booking problems |
| User account and booking history | Users can track reservations |
| Admin dashboard | Staff can manage data and monitor bookings |
| Events and promotions page | Supports community growth and marketing |

## 3. Website Goals

General goals:

- Provide an online booking service for Arenangor facilities.
- Make facility information, schedules, and prices easy to access.
- Support Arenangor as a sports, fitness, and community hub.

Specific goals:

- Allow users to register, log in, and book available facilities.
- Allow admins to manage facilities, time slots, bookings, payments, events, and users.
- Show booking status such as pending, confirmed, cancelled, or completed.
- Provide a responsive interface for mobile and desktop users.
- Provide reports for booking activity and revenue.

## 4. User Analysis

Target users:

| User Type | Description |
| --- | --- |
| Guest | Visitor who explores facilities, pricing, events, and promotions |
| Member/User | Registered user who books facilities and manages profile/bookings |
| Admin/Staff | Staff who manages facility data, bookings, payments, and reports |

User needs:

| User | Needs |
| --- | --- |
| Guest | View home page, facilities, pricing, events, and contact information |
| Member/User | Register, log in, book facility, view booking history, update profile |
| Admin/Staff | CRUD facilities, manage schedules, confirm bookings, manage payments, view reports |

## 5. System Requirements

Functional requirements:

| No | Feature | Description |
| --- | --- | --- |
| 1 | Home/onboarding page | Introduce Arenangor, value proposition, facilities, and call to action |
| 2 | Facility catalog | Show mini soccer, basketball, futsal, tennis, badminton, volleyball, padel, gym, and community space |
| 3 | Facility detail | Show description, price, location, available time slots, and rules |
| 4 | Register | New users can create an account |
| 5 | Login/logout | Users and admins can authenticate |
| 6 | Booking | Users choose facility, date, time slot, and submit booking |
| 7 | Booking history | Users can view booking list and status |
| 8 | Profile | Users can update personal information |
| 9 | Events page | Show tournaments, mini-leagues, community nights, and promotions |
| 10 | Admin dashboard | Show booking summary, revenue summary, and recent activity |
| 11 | Facility CRUD | Admin can create, read, update, and delete facility data |
| 12 | Schedule CRUD | Admin can manage available time slots |
| 13 | Booking management | Admin can confirm, cancel, or complete bookings |
| 14 | Payment status | Admin can update payment status |
| 15 | Reports | Admin can view booking and revenue reports |

Non-functional requirements:

| Category | Requirement |
| --- | --- |
| Hardware | Laptop with minimum 8GB RAM and SSD storage |
| Software | Browser, VS Code, Node.js, SQLite/MySQL, Git |
| Security | Password hashing, session/token management, input validation |
| Performance | Main pages load quickly and avoid unnecessary large assets |
| Responsiveness | Works on mobile, tablet, and desktop |
| Usability | Booking flow should be clear in 3 to 4 steps |

## 6. Page List

Public pages:

| No | Page | Function |
| --- | --- | --- |
| 1 | Home / Onboarding | Brand introduction, benefits, facilities preview, booking CTA |
| 2 | Facilities | List all sports facilities with price and availability preview |
| 3 | Facility Detail | Detail information and available booking slots |
| 4 | Events | Show tournaments, leagues, open gym nights, and promotions |
| 5 | About | Background, brand story, location, and community focus |
| 6 | Contact | Location, contact form, social media, and FAQ |
| 7 | Login | User/admin authentication |
| 8 | Register | Account creation |

User pages:

| No | Page | Function |
| --- | --- | --- |
| 1 | User Dashboard | Quick booking access and booking summary |
| 2 | Create Booking | Select facility, date, time, and submit booking |
| 3 | My Bookings | View booking history and status |
| 4 | Profile | Update user information |

Admin pages:

| No | Page | Function |
| --- | --- | --- |
| 1 | Admin Dashboard | Summary cards, recent bookings, revenue overview |
| 2 | Manage Facilities | CRUD facility data |
| 3 | Manage Schedules | CRUD availability and time slots |
| 4 | Manage Bookings | Confirm, cancel, complete bookings |
| 5 | Manage Users | View and manage user accounts |
| 6 | Manage Events | CRUD event and promotion data |
| 7 | Reports | Booking and revenue reports |

## 7. Sitemap

```text
Home
|-- Facilities
|   |-- Facility Detail
|   |-- Create Booking
|-- Events
|-- About
|-- Contact
|-- Login
|-- Register

User Dashboard
|-- Create Booking
|-- My Bookings
|-- Profile
|-- Logout

Admin Dashboard
|-- Manage Facilities
|-- Manage Schedules
|-- Manage Bookings
|-- Manage Users
|-- Manage Events
|-- Reports
|-- Logout
```

## 8. Use Case

Actors:

- Guest
- Member/User
- Admin/Staff

Guest activities:

- View home page
- View facilities
- View events and promotions
- Register
- Login

Member/User activities:

- Login
- View facility detail
- Create booking
- View booking history
- Cancel pending booking
- Update profile
- Logout

Admin/Staff activities:

- Login
- Manage facility data
- Manage schedule data
- Manage booking status
- Manage payment status
- Manage event data
- View reports
- Logout

## 9. Wireframe Plan

Home page:

```text
------------------------------------------------
LOGO / NAVIGATION / LOGIN BUTTON
------------------------------------------------
HERO: Arenangor + CTA Book Now
------------------------------------------------
FACILITY PREVIEW CARDS
------------------------------------------------
WHY ARENANGOR / VALUE PROPOSITION
------------------------------------------------
EVENTS OR PROMOTIONS PREVIEW
------------------------------------------------
LOCATION + CONTACT
------------------------------------------------
FOOTER
```

Booking page:

```text
------------------------------------------------
HEADER
------------------------------------------------
STEP 1: Choose Facility
STEP 2: Choose Date
STEP 3: Choose Time Slot
STEP 4: Confirm Booking
------------------------------------------------
BOOKING SUMMARY PANEL
------------------------------------------------
SUBMIT BUTTON
```

Admin dashboard:

```text
------------------------------------------------
SIDEBAR / HEADER
------------------------------------------------
SUMMARY CARDS: bookings, revenue, users, facilities
------------------------------------------------
RECENT BOOKINGS TABLE
------------------------------------------------
POPULAR FACILITIES / REPORT CHART
```

## 10. Database Design

Recommended tables:

users:

| Field | Type | Notes |
| --- | --- | --- |
| id | INT/UUID | Primary key |
| name | VARCHAR | User full name |
| email | VARCHAR | Unique |
| password_hash | VARCHAR | Hashed password |
| phone | VARCHAR | Optional |
| role | ENUM | user, admin |
| created_at | DATETIME | Created timestamp |

facilities:

| Field | Type | Notes |
| --- | --- | --- |
| id | INT/UUID | Primary key |
| name | VARCHAR | Facility name |
| slug | VARCHAR | URL slug |
| category | VARCHAR | Court, gym, community |
| description | TEXT | Facility description |
| price_per_hour | DECIMAL | Booking price |
| capacity | INT | Optional |
| image_url | VARCHAR | Facility image |
| status | ENUM | active, inactive |

schedules:

| Field | Type | Notes |
| --- | --- | --- |
| id | INT/UUID | Primary key |
| facility_id | INT/UUID | Foreign key to facilities |
| day_of_week | VARCHAR | Monday to Sunday |
| start_time | TIME | Start time |
| end_time | TIME | End time |
| status | ENUM | available, unavailable |

bookings:

| Field | Type | Notes |
| --- | --- | --- |
| id | INT/UUID | Primary key |
| user_id | INT/UUID | Foreign key to users |
| facility_id | INT/UUID | Foreign key to facilities |
| booking_date | DATE | Booking date |
| start_time | TIME | Start time |
| end_time | TIME | End time |
| total_price | DECIMAL | Calculated price |
| booking_status | ENUM | pending, confirmed, cancelled, completed |
| payment_status | ENUM | unpaid, paid, refunded |
| notes | TEXT | Optional |
| created_at | DATETIME | Created timestamp |

events:

| Field | Type | Notes |
| --- | --- | --- |
| id | INT/UUID | Primary key |
| title | VARCHAR | Event title |
| description | TEXT | Event description |
| event_date | DATE | Event date |
| image_url | VARCHAR | Event poster |
| status | ENUM | draft, published |

payments:

| Field | Type | Notes |
| --- | --- | --- |
| id | INT/UUID | Primary key |
| booking_id | INT/UUID | Foreign key to bookings |
| amount | DECIMAL | Payment amount |
| method | VARCHAR | Transfer, QRIS, cash |
| status | ENUM | pending, paid, failed, refunded |
| paid_at | DATETIME | Optional |

Relationships:

```text
users (1) ----< bookings (N)
facilities (1) ----< schedules (N)
facilities (1) ----< bookings (N)
bookings (1) ----< payments (N)
```

## 11. Recommended Tech Stack

Option chosen for this project:

| Layer | Technology | Reason |
| --- | --- | --- |
| Front end | HTML, CSS, JavaScript | Easy to explain for final project and matches common webdev basics |
| Back end | Node.js with Express | Clear API structure and beginner-friendly full-stack workflow |
| Database | SQLite for development, MySQL optional for final deployment | SQLite is easy locally; schema can be converted to MySQL |
| Styling | Custom CSS with responsive layout | Avoids heavy setup and keeps source code easy to understand |
| Authentication | Session or JWT with hashed passwords | Matches lecturer security requirements |

Alternative if lecturer requires XAMPP:

| Layer | Technology |
| --- | --- |
| Front end | HTML, CSS, JavaScript |
| Back end | PHP |
| Database | MySQL |
| Local server | XAMPP or Laragon |

## 12. Development Steps

Step 1: Project setup

- Create folder structure.
- Prepare front-end pages.
- Prepare back-end API structure.
- Prepare database schema and seed data.

Step 2: Front-end public pages

- Home/onboarding page.
- Facilities page.
- Facility detail page.
- Events page.
- About/contact page.

Step 3: Authentication

- Register page.
- Login page.
- Logout function.
- Role-based navigation for user and admin.

Step 4: Booking flow

- Facility selection.
- Date and time slot selection.
- Booking confirmation.
- Booking history.

Step 5: Admin dashboard

- Summary cards.
- Manage facilities.
- Manage schedules.
- Manage bookings.
- Manage events.
- Reports page.

Step 6: Database integration

- Connect forms to API.
- Store users, facilities, bookings, events, and payments.
- Add seed data for Arenangor facilities.

Step 7: Testing and polish

- Test login/logout.
- Test booking creation.
- Test admin CRUD.
- Test responsive layout.
- Fix validation and UI issues.

Step 8: Final deliverables

- Source code.
- Database SQL file.
- Planning document.
- Sitemap.
- Use case diagram.
- ERD.
- Hosting link.
- Demo video script.

## 13. Risks and Mitigation

| Risk | Mitigation |
| --- | --- |
| Booking logic becomes too complex | Start with fixed hourly slots |
| Database setup takes too long | Use SQLite first, export SQL later |
| UI is unfinished near deadline | Build core pages first, polish after |
| Login security issues | Use password hashing and validation |
| Deployment problems | Keep a local demo ready and deploy after core features work |

## 14. Success Criteria

- Public pages are complete and responsive.
- User can register, log in, book a facility, and view booking history.
- Admin can manage facilities, schedules, bookings, and events.
- Database stores all important data correctly.
- Booking status and payment status are visible.
- Project has planning document, sitemap, use case, ERD, source code, and database SQL.

