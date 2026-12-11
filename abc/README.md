# Subham Patra — Portfolio

A redesigned React + Vite developer portfolio.

## Run locally

```bash
npm install
npm run dev
```

## Build for deployment

```bash
npm run build
```

## EmailJS

The contact form keeps the existing EmailJS integration. Add these values to a local `.env` file (and to Vercel Project Settings → Environment Variables):

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

Do not commit the `.env` file. The form expects the existing EmailJS template to accept `from_name`, `from_email`, `to_name`, `to_email`, and `message` parameters.

## Before publishing

- Add the latest resume as a public asset and link it from the hero if you want a CV download button.
- Add verified live-demo/repository URLs for projects where they are currently missing.
- Replace any project descriptions/statuses that have changed since this version.
