# Mwangaza Academy: Tier 2 Advanced Interactive Static School Website

## 1. Project Overview

Mwangaza Academy is a fictional Kenyan school website. It presents a school's identity, academic programmes, admissions information, news, events, a photo gallery, achievements and contact details. Every name, staff member, statistic, event, achievement and contact detail is demonstration content and does not describe a real institution.

## 2. Website Objectives

- Communicate the school's identity, values and programmes to parents and prospective students.
- Give admissions information clearly, without claiming that applications are being submitted.
- Show news, events and achievements through interactive listings driven by local data files.
- Make contacting the school easy, with frontend-only form validation that is honest about not sending messages.

## 3. Technology Stack

- HTML5 for structure (11 pages).
- CSS3 with custom properties, Grid and Flexbox.
- Vanilla JavaScript (classic deferred scripts, no modules, no frameworks, no build step).
- Google Fonts (Fraunces for headings, Inter for body text).
- Images hosted on Pexels and referenced by URL.

There is no backend, database, authentication, CMS or admin dashboard.

## 4. Folder Structure

```
index.html, about.html, admissions.html, academics.html, departments.html,
school-life.html, news.html, events.html, gallery.html, achievements.html,
contact.html

assets/
  css/     style.css, components.css, responsive.css
  js/      main.js, layout.js, navigation.js, modal.js, slider.js, accordion.js,
           departments.js, tabs.js, search.js, animations.js, forms.js,
           gallery.js, listings.js, achievements.js, icons.js
data/      school.js, news.js, events.js, gallery.js, achievements.js, departments.js
favicon.svg, robots.txt, sitemap.xml, LICENSE, .gitignore, README.md
```

## 5. Pages and Their Responsibilities

- **index.html**: hero slider, welcome, statistics, feature cards, programme cards, school life preview, upcoming events, latest news, gallery preview, call to action.
- **about.html**: story, mission, vision, core values, principal's message, leadership, history timeline.
- **admissions.html**: who can apply, requirements, documents, six-step process, assessment and interview, KES fee table, FAQ.
- **academics.html**: philosophy, curriculum stages, learning areas, programmes, term calendar tabs, assessment, support.
- **departments.html**: seven departments in tabs, each with subjects, objectives and highlights.
- **school-life.html**: clubs, sports, arts, leadership, trips, wellbeing, gallery preview.
- **news.html**: searchable, filterable news listing with article detail modal and Load More.
- **events.html**: searchable, filterable events with upcoming/past filter and event detail modal.
- **gallery.html**: filterable photo grid with lightbox (arrow keys, Escape, swipe).
- **achievements.html**: filterable achievement cards and a year-ordered timeline.
- **contact.html**: contact details, validated enquiry form, WhatsApp link, demonstration map.

## 6. JavaScript Architecture

All scripts attach to a single namespace, `window.Mwangaza`, so the site works from disk and on GitHub Pages without modules.

- `main.js`: shared utilities (`M.utils`), homepage previews, and guarded startup for each feature module.
- `layout.js`: renders the shared header and footer into every page.
- `navigation.js`: sticky header, dropdowns, mobile menu, announcement bar.
- `modal.js`: reusable accessible dialog with focus trapping and Escape to close.
- `slider.js`: hero carousel with autoplay, dots, arrows and swipe.
- `accordion.js`: accessible expandable panels.
- `departments.js`: builds the department tabs from data.
- `tabs.js`: keyboard-accessible tab sets.
- `search.js`: site-wide search over pages, programmes, departments, news and events.
- `animations.js`: scroll reveal and animated counters using Intersection Observer.
- `forms.js`: contact and newsletter validation with honest status messages.
- `gallery.js`: gallery grid, filters and lightbox.
- `listings.js`: news and events listings, filters, search, Load More and detail modals.
- `achievements.js`: achievements cards, filters and timeline.
- `icons.js`: SVG icon sprite.

## 7. CSS Architecture

- `style.css`: design tokens, reset, typography, containers, sections, buttons, utilities.
- `components.css`: header, navigation, cards, slider, tabs, accordions, modals, gallery, forms, footer and other reusable components.
- `responsive.css`: breakpoints at 480, 768, 1024, 1280 and 1440 pixels (mobile first).

Reduced motion is respected in both CSS and JavaScript.

## 8. Data Architecture

Content lives in `data/*.js` and is separate from rendering logic.

- `school.js`: school name, phone, email, address, WhatsApp number, opening hours and social links.
- `news.js`: ten articles with IDs `news-001` to `news-010`.
- `events.js`: ten events with IDs `event-001` to `event-010`.
- `gallery.js`: twenty photographs with IDs `gallery-001` to `gallery-020`.
- `achievements.js`: twelve achievements with IDs `ach-001` to `ach-012`.
- `departments.js`: seven departments with IDs such as `dept-mathematics`.

The homepage previews and the listing pages read from the same data files.

## 9. Running Locally

No build or server is required. Open `index.html` directly in a browser, or serve the folder with any static file server, for example `python3 -m http.server` run from the project folder, then visit `http://localhost:8000`.

## 10. Adding News Articles

Open `data/news.js` and add an object to the array with a unique `id` (for example `news-011`), `title`, `category` (Academic, Sports, Community or Announcements), `date` (YYYY-MM-DD), `image`, `imageAlt`, `excerpt`, and `content` as an array of paragraphs. The article appears on the homepage and news page automatically.

## 11. Adding Events

Open `data/events.js` and add an object with a unique `id` (for example `event-011`), `title`, `category` (Academic, Sports, Community or Meetings), `date` (YYYY-MM-DD), `time`, `location`, `description`, `image` and `imageAlt`. Events are marked upcoming or past automatically from the date.

## 12. Adding Gallery Photographs

Open `data/gallery.js` and add an object with a unique `id` (for example `gallery-021`), `category` (Campus, Academics, Students, Sports, Events or Facilities), `caption`, `image` and `alt`. Use a Pexels image URL with the same size parameters as the existing entries.

## 13. Updating Achievements

Open `data/achievements.js` and edit or add objects with `id`, `title`, `category` (Academic, Sports, Competitions, Awards or Student), `year`, `description`, `image` and `alt`. Cards and the timeline update automatically.

## 14. Updating School Information

Open `data/school.js` to change the phone number, email, address, WhatsApp number, opening hours or social links. The header and footer read these values. The contact page also contains the phone, email and address, so update those in `contact.html` if you change them.

## 15. Deploying to GitHub Pages

1. Create a new public repository on GitHub named `Tier2-Advanced-Interactive-School-Website`.
2. Upload all project files to the repository root, keeping `index.html` at the top level.
3. In the repository, open **Settings**, then **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then save.
5. After a minute the site is live at `https://YOUR-USERNAME.github.io/Tier2-Advanced-Interactive-School-Website/`.
6. Replace every `YOUR-USERNAME` in the canonical links, Open Graph URLs, `sitemap.xml` and `robots.txt` with your GitHub username.

## 16. Known Limitations

- Contact and newsletter forms are demonstration only. They validate input but never send or store anything.
- The map is a neutral demonstration location, not a verified address.
- Statistics, staff, achievements, fees and events are fictional.
- Images are loaded from Pexels at runtime, so they need an internet connection.
- The site has been checked by reading the code and links; it has not been tested in a live browser across every device.
- Admissions downloads are not provided, because no real sample documents are included.

## 17. Features Reserved for Tier 3 and Above

- A real contact form and newsletter connected to a backend or email service.
- Online admissions applications with storage and staff review.
- An administrator dashboard for editing news, events and gallery content.
- Accounts and sign-in for parents, students and staff.
- Live calendar synchronisation and event registration.
- Payments for school fees.

## Image Credits

Photographs are from Pexels (https://www.pexels.com) and are used under the Pexels licence. Each image URL is referenced in the data files and pages. Images are used for demonstration only and do not depict the fictional school's actual people or buildings.

## Licence

MIT. See `LICENSE`.
