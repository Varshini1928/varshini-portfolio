# Varshini Portfolio

A unique, professional and highly automated portfolio built with Next.js 16 and designed for Vercel.
https://varshini-portfolio-nine.vercel.app/

## Features

- Premium responsive design with dark/light mode
- Animated sections with Framer Motion
- Real project cards based on Varshini's GitHub repositories
- Live GitHub repository, stars, forks and recent activity
- Contribution calendar through GitHub GraphQL
- Contact form with optional Resend email delivery
- Google Drive resume integration
- SEO and Open Graph metadata
- Hourly server-side GitHub data revalidation
- Vercel-ready configuration

## Run Locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```env
GITHUB_USERNAME=Varshini1928
GITHUB_TOKEN=
RESUME_URL=https://drive.google.com/file/d/1KeosS9BI1wHN2adGJoKYSu0YWQOekUeS/view?usp=sharing
RESEND_API_KEY=
CONTACT_TO_EMAIL=varshini.asr@gmail.com
```

- `GITHUB_TOKEN` is optional for public repository data, but required for the contribution calendar.
- `RESEND_API_KEY` is optional. Add it to enable real email delivery from the contact form.
- Never commit real tokens into GitHub.

## Deploy to Vercel

1. Create a new GitHub repository and push this project.
2. Open Vercel and select **Add New → Project**.
3. Import the repository.
4. Add the environment variables under **Settings → Environment Variables**.
5. Click **Deploy**.

You can also use:

```bash
npm install -g vercel
vercel
vercel --prod
```
