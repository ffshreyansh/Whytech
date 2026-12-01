# Goodform Studio

A Next.js agency website with landing, services, work, and contact pages.

## Getting started

Install dependencies with `npm install`, then run `npm run dev`. Open http://localhost:3000.

## Contact form

The contact form sends inquiries to your inbox using the ZeptoMail email API.
In ZeptoMail, verify your sending domain and create a Mail Agent send mail token.
Add these server-only variables to `.env.local` and to your hosting environment:

```env
ZEPTOMAIL_API_URL=https://zeptomail.zoho.com/v1.1/email
ZEPTOMAIL_TOKEN=your_send_mail_token
ZEPTOMAIL_FROM=inquiries@your-verified-domain.com
CONTACT_EMAIL=your-personal-email@example.com
```

Use the API URL shown in your ZeptoMail Mail Agent for your account's data center.
The token may include the `Zoho-enczapikey` prefix copied from ZeptoMail, or just
the token itself. The sender must use your
verified domain; the recipient can be your personal email address. Replies go
to the visitor's email address. Restart the server after changing local
environment variables. A successful submission means ZeptoMail accepted the
message, not that delivery is guaranteed; check its email logs for bounces.

The endpoint needs a deployment that supports Next.js route handlers. Before
launch, configure rate limiting or bot protection at your hosting provider for
`/api/contact`; the form's hidden field alone does not prevent abuse.

## Before launch

- Replace the temporary Goodform Studio name and site metadata with the agency's real details.
- Update case-study content in `public/works.json`; the work listing, home page, and detail routes are generated from it.
- Configure ZeptoMail and test delivery to your inbox; add contact details and a booking link if needed. The form does not book calls.
