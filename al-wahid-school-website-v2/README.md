# Al Wahid School System Jatoi — Official Website

A responsive, multi-page educational institution website built with semantic **HTML5**, modern **CSS3** (Flexbox & CSS Grid), and **Vanilla JavaScript**, featuring a built-in **Admin Activity Photo Upload System**.

## Pages & Features Included
1. **Home (`index.html`)** — Hero banner, key statistics, school highlights, and admission CTA.
2. **About Us (`about.html`)** — School history (Established 2013), mission, vision, and core values.
3. **Academics (`academics.html`)** — Primary, Middle, and Secondary levels with core subjects.
4. **Admissions (`admissions.html`)** — 4-step admission procedure and required document checklists.
5. **Faculty (`faculty.html`)** — Dedicated teaching staff directory with graceful image fallbacks.
6. **Facilities (`facilities.html`)** — Computer Lab, Science Lab, Library, Playground, Transport, and Security.
7. **Gallery & Activities (`gallery.html`)** — Category filtering, full-screen lightbox viewer, and a PIN-protected **Admin Photo Upload Dashboard** (Demo PIN: `1234`) with automatic image compression.
8. **News & Events (`news.html`)** — Latest announcements with interactive detail modals.
9. **Contact Us (`contact.html`)** — School timings, address, interactive inquiry form, and direct WhatsApp integration.

## Admin Photo Upload Guide
- Open `gallery.html` and click **"🔐 Admin: Add Activity Photos"** (or click **"Admin Photo Upload"** in the footer).
- Enter the Admin PIN (`1234` — editable inside `js/script.js` at `const ADMIN_PIN = "1234"`).
- Select one or multiple photos from your phone or PC, add the Activity Title, Category, and Date, and click **Publish Pictures to Gallery**.
