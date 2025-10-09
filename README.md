# smartdelivery-management-system
A role-based delivery management system built with Node.js, Express, and Handlebars. Includes authentication, admin and manager dashboards, personnel management, and delivery assignment features

# Here are the trial login credentials.
.# DeliverySys - MPA (Node + Express + HBS + JSON storage)

## Quick start
1. `npm install`
2. `npm start`
3. Open `http://localhost:3000`

## Default accounts (for demo)
- Admin: username `admin` / password `1234`
- Logistics Manager: username `john` / password `manager123`
- Delivery: username `david` / password `deliver123`

## Features
- Role-based access: Admin, Admin, Logistics, Driver.
- Admins/Main Admins can manage logistics managers.
- Logistics managers can add drivers and assign deliveries using landmarks and optional lat/lng.
- Drivery guys can view assigned deliveries, update status, flag issues.
- Priority tagging (High/Medium/Low) with color badges.
- Offline simulation: driver status updates saved locally and synced to `/sync/updates` when online.
- Data stored in local JSON files under `/data`.

## Files of interest
- `data/*.json` — persistent local data (users, deliveries, feedback, performance).
- `helpers/jsonStore.js` — read/write helpers.
- `middlewares/roles.js` — session and role guards.
- `routes/` — route handlers for auth, admin, logistics, driver, sync.
- `views/` — HBS templates.
- `public/js/offlineSync.js` + `public/js/driverUI.js` — offline simulation.

## Notes & security
- Passwords are plaintext for quick testing. **Hash with bcrypt** for real systems.
- `helpers/jsonStore.js` uses a simple in-memory lock — sufficient for this assignment, not production-grade.
- Do not expose `data` folder via static hosting.

## How to demo offline mode
1. Login as `delivery`.
2. Go to your dashboard.
3. Turn off network (or simulate offline in browser devtools).
4. Click "Mark Delivered" on a parcel — the app will save update locally.
5. Turn network back on — the script syncs updates to server automatically.


