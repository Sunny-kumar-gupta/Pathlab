# PathLab — React UI

A full-featured pathology lab website built in React, faithfully implementing the UI/UX designs from the PathLab mockup PDF.

## Pages Included

| Page | Route / State |
|------|--------------|
| Landing Page | Default (public) |
| Login / Register | `login` state |
| Patient Dashboard | After login as patient |
| Book a Test | Sidebar → Book Test |
| My Reports | Sidebar → My Reports |
| Billing & Invoices | Sidebar → Payments |
| Admin Dashboard | Login with "admin" in email |
| Admin Billing | Sidebar → Billing & Invoices |

## Getting Started

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000)

## Demo Login

- **Patient view**: Enter any email (e.g. `john@example.com`) and any password → click Sign In
- **Admin view**: Enter any email containing "admin" (e.g. `admin@pathlab.com`) → click Sign In
- Or just leave the email blank to enter admin view directly

## Tech Stack

- React 18
- Recharts (revenue bar chart on admin dashboard)
- Lucide React (icons)
- CSS modules (per-page CSS files, no external CSS framework)
- Google Fonts: DM Sans + DM Serif Display

## Project Structure

```
src/
  context/
    AppContext.jsx       # Global state: auth, routing, sidebar page
  components/
    Sidebar.jsx          # Collapsible sidebar nav (patient + admin variants)
    AppLayout.jsx        # Shell with sidebar + routed main content
  pages/
    LandingPage.jsx      # Public marketing homepage
    LoginPage.jsx        # Login / Register split-screen
    PatientDashboard.jsx # Patient home with stats + recent tests
    BookTest.jsx         # 4-step test booking with live summary
    Reports.jsx          # Report list + detailed CBC-style report view
    Billing.jsx          # Invoice list + invoice detail panel
    AdminDashboard.jsx   # Admin home with bar chart + patient table
    PlaceholderPage.jsx  # Stub for remaining nav items
```
