# Portfolio API

A small Node.js serverless backend built to power the contact form on my [portfolio site](https://nataliatorres.github.io/). Built as a way to gain practical Node.js experience.

## What it does

Receives contact form submissions (name, email, message) and sends them to my inbox via email, using a Netlify serverless function and Nodemailer.

## Tech stack

- **Node.js** — runtime
- **Netlify Functions** — serverless hosting, no persistent server required
- **Nodemailer** — sends the email on each submission
- **Gmail SMTP** (via App Password) — email delivery

## How it works

1. The contact form on my portfolio sends a `POST` request with `name`, `email`, and `message` in the body.
2. The function validates the input.
3. If valid, it sends an email to me with the submitted details, using the sender's email as the reply-to address.
4. Returns a JSON response indicating success or failure.

## Project structure

```
portfolio-api/
├── netlify/
│   └── functions/
│       └── contact.js      # the serverless function handling form submissions
├── netlify.toml             # Netlify build/function config
├── package.json
└── .env                      # local environment variables (not committed)
```

## Environment variables

The following are required (set locally in `.env`, and in Netlify's dashboard for production):

| Variable | Description |
|---|---|
| `EMAIL_USER` | Gmail address used to send the email |
| `EMAIL_PASS` | Gmail App Password (not your regular password) |
| `EMAIL_TO` | Email address that receives the form submissions |

## Running locally

```bash
npm install
netlify dev
```

## Testing the endpoint

```bash
curl -X POST https://nataliasportfolioapi.netlify.app/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello!"}'
```

## Live endpoint

```
https://nataliasportfolioapi.netlify.app/.netlify/functions/contact
```

## Why I built this

I wanted hands-on, practical experience with Node.js beyond theory — this project let me build, deploy, and debug a real backend service that's live in production, powering my own portfolio's contact form.
