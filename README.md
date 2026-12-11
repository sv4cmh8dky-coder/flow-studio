# Flow Studio — Yoga & Pilates

Independent fictional responsive business website portfolio demo. Open `index.html` in a modern browser or deploy the files to GitHub Pages. No build dependencies required. Internet access is required for contact form submission.

## Features
- Responsive navigation, classes, memberships and instructor carousel
- Six-image studio and practice gallery with individual detail dialogs, descriptive text and Escape to close
- Contact form with optional detailed message, native validation and Formspree submission, success and error feedback
- Basic page metadata and optimized local JPEG images

## Editing
Edit text and gallery captions and data-description attributes in `index.html`, styling in `style.css`, and interactions in `script.js`. Images are stored in `assets/`.

All images are AI-generated concept imagery, not photographs of actual clients or events. Studio, instructors and prices are fictional; Düsseldorf is an illustrative location. The form sends enquiries to the portfolio owner, not to an operating studio.

## Contact form
The endpoint is configured in the form action in `index.html`. Formspree handles submission and email routing. Verify recipient settings and test from the deployed site before relying on delivery. No live submission was performed during this update.

## V8 upgrade
New generated male Pilates hero, Berlin-time opening hours, current/next week timetable and filters, class details, registration requests, workshops, news, trial class and FAQ. Timetable and workshops are fictional example content, not live availability. Registration uses the existing Formspree endpoint; no automatic reservation, account, payment or capacity tracking. Existing gallery assets and prices retained. The previously requested gallery note removal is carried forward. To test locally, run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Test actual email delivery only with the owner's permission. Free service limits apply.

## V9
Nine separate pages with shared navigation, no duplicate page links in the footer or homepage. Class, membership/pass and workshop requests live on their respective pages; general enquiries on Contact. Existing Formspree endpoint retained. All requests require manual confirmation. Sample schedules and events are fictional. Run `python3 -m http.server 8000` from this folder.

## V10
Expanded the homepage with a welcome introduction, studio benefits, studio experience and a workshop highlight. Reuses the existing studio photograph. All other pages and JavaScript are unchanged.

## V12
Homepage and About formatting; fictional studio history from 1997; timetable uses compatible DOM methods; membership and workshop enquiries redirect to Contact with interest preselected.
