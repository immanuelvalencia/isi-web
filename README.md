# ISI Company Website

A green-and-white Next.js company website for Intelligent Systems Innovation, ready to deploy on Vercel.

## What to install

1. Install Visual Studio Code: https://code.visualstudio.com/
2. Install Node.js LTS or newer: https://nodejs.org/
3. Open this folder in VS Code.

PowerShell may block the `npm` shortcut on Windows. If that happens, use `npm.cmd` in the commands below.

## Install dependencies

```powershell
npm.cmd install
```

## Run locally

```powershell
npm.cmd run dev
```

Then open:

```text
http://localhost:3000
```

## Stop the server

In the terminal running Next.js, press:

```text
Ctrl + C
```

## Project structure

```text
app/
  components/
    Header.js
    Footer.js
    ContactForm.js
  contact/page.js
  products/page.js
  services/page.js
  page.js
public/
  assets/logo.png
```

The navigation lives in `app/components/Header.js`, so you only edit it in one place.

## Deploy to Vercel

1. Push this project to GitHub.
2. Go to https://vercel.com/new.
3. Import the repository.
4. Vercel should detect **Next.js** automatically.
5. Deploy with the default settings.

Typical Vercel settings:

```text
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
```

## Customize before publishing

- Replace the sample email and phone number.
- Replace the contact form alert with Formspree, Vercel Functions, or another email tool.
- Keep your logo at `public/assets/logo.png`.
