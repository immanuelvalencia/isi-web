# ISI Company Website

A simple green-and-white company website that can be deployed directly to Vercel.

## What to install

1. Install Visual Studio Code: https://code.visualstudio.com/
2. Install the VS Code extension named **Live Server** by Ritwick Dey.
3. Optional for Vercel command-line deploys: install Node.js LTS from https://nodejs.org/
4. Optional after Node.js is installed: install the Vercel CLI with:

```powershell
npm install -g vercel
```

## Run locally in VS Code

1. Open this folder in VS Code.
2. Right-click `index.html`.
3. Click **Open with Live Server**.

## Deploy to Vercel

### Easiest option

1. Create a GitHub repository.
2. Upload or push these files.
3. Go to https://vercel.com/new.
4. Import the GitHub repository.
5. Deploy with the default settings.

### CLI option

After installing Node.js and Vercel CLI:

```powershell
vercel
```

For production:

```powershell
vercel --prod
```

## Customize before publishing

- Replace `ISI` with your real company name.
- Replace the sample email and phone number in `index.html`.
- Edit the services and about text.
- Connect the contact form to Formspree, Vercel Functions, or another email service.
