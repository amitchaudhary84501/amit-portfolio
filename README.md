# Amit Chaudhary | Developer Portfolio

A responsive React portfolio featuring my development work, technical skills and professional background. The interface combines a clean, dark glass-inspired design with animated architecture visuals and dedicated project case studies.

![Portfolio homepage](public/images/portfolio-home.png)

## Projects

| Project | Focus |
| --- | --- |
| **Workforce HRMS** | Android and ASP.NET Core HR management workflows, role-based access, SQL Server and API integration |
| **SikarwarMart** | Native Android e-commerce experience, REST API integration, catalog, wishlist, cart and checkout workflows |
| **Personal Developer Portfolio** | Responsive React interface, design, case studies and email contact form |

## Tech stack

- **React** — component-based frontend
- **Vite** — development server and production build
- **JavaScript, HTML and CSS** — semantic markup, responsive layouts, CSS animations and glass effects
- **Figma** — original UI design reference

## Features

- Responsive desktop and mobile layouts
- Independent project case-study routes, using hash navigation
- Actual screenshots from local previews and authorized QA environments
- Qualitative technical skill indicators
- Contact form with validation, spam protection and email delivery via FormSubmit
- Direct links to professional profiles and a downloadable PDF resume
- Reduced-motion support and keyboard focus indicators

## Getting started

Prerequisites: Node.js 20.19+ or 22.12+ and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Project screenshots

### Workforce HRMS

Screenshots from the synthetic-data QA environment.

<p>
  <img src="public/images/hrms-admin.png" width="250" alt="HRMS admin dashboard">
  <img src="public/images/hrms-modules.png" width="250" alt="HRMS module navigation">
</p>

### SikarwarMart

Actual screenshots of the Android app running on a virtual device.

<p>
  <img src="public/images/sikarwarmart-home.png" width="250" alt="SikarwarMart home screen">
  <img src="public/images/sikarwarmart-categories.png" width="250" alt="SikarwarMart category navigation">
</p>

## Repository structure

```text
src/
  main.jsx           React application, project data and navigation
  styles.css         Responsive design and animations
public/images/        Portfolio and case-study screenshots
index.html            HTML entry point
vite.config.js         Vite configuration
package.json           Project metadata and npm scripts
package-lock.json      Reproducible dependency versions
```

## Professional profiles

- [GitHub](https://github.com/amitchaudhary84501)
- [LinkedIn](https://www.linkedin.com/in/amitchaudhary84501)

The repository contains the portfolio application only. The featured projects' source code, databases, credentials and unpublished deployment configurations are not included.
