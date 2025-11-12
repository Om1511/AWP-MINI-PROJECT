# Feedback Collection System (Static)

## Overview
This is a static, client-side Feedback Collection System that stores data in the browser's `localStorage`. It includes:
- Login (default admin: admin@gmail.com / admin123)
- Feedback form (stored locally)
- Admin dashboard (view, search, filter)
- Export buttons (JSON, Word report, PPTX)
- Project ZIP ready for VS Code

## How to use
1. Unzip the `feedback_project.zip` into a folder and open `index.html` in a browser.
2. Sign in with the admin credentials or continue as guest.
3. Submit feedback using the form. Visit Dashboard to view entries.
4. Use Export buttons to download files.

## Files
- index.html — Login and feedback form
- dashboard.html — Admin dashboard UI
- styles.css, app.js, dashboard.js — supporting code
- report_10_page.docx — sample 10-page Word report
- presentation_6_slide.pptx — sample 6-slide PowerPoint
- project_download.zip — ZIP of the project for quick download

## Notes
- This is a client-side demo. For production, add server-side storage, authentication, and input validation.
