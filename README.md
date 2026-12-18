# Main Crafts Technology – Full Stack Web Development Internship (Task 3)

## Project Overview
Task 3 extends the multi-page website from Task 2 by adding JavaScript contact-form validation, browser LocalStorage saving, and a page that dynamically displays saved submissions.

## Technologies
- HTML5
- CSS3 (Flexbox, Grid and responsive media queries)
- JavaScript (DOM, events, validation and LocalStorage)

## Pages
- `index.html` – Home page with hero section and services.
- `about.html` – About the company and its values.
- `contact.html` – Contact form with client-side validation.
- `submissions.html` – Dynamically displays messages saved in LocalStorage.

## Features
- Responsive navigation on desktop and mobile.
- Name, email and message fields are required.
- Email format is checked before saving.
- Valid submissions are stored in LocalStorage under `mainCraftContactSubmissions`.
- Saved messages are displayed dynamically on the Submissions page.
- Clear All removes saved submissions after confirmation.

## How to Run
1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser (or use the VS Code Live Server extension).
4. Open Contact, fill all fields with valid details and submit.
5. Open Submissions to view the saved message.

## Important Note
LocalStorage is browser- and device-specific. The form data stays in the same browser on the same device and is not sent to a server. Clearing browser site data may remove saved submissions.
