# Lola K. Photography

A photography portfolio website for a 19-year-old photographer. Built with Next.js 14, Tailwind CSS, and designed for AWS Amplify hosting.

## Current State: Mockup

The site is fully designed and functional as a static mockup with placeholder content (picsum.photos images, sample copy). All pages are built and deployed. Backend integrations are **not yet wired up** — see the Production section below.

### Pages
| Route | Description |
|---|---|
| `/` | Home — hero, featured photos, gallery teasers, CTA |
| `/portfolio` | All gallery categories |
| `/portfolio/[slug]` | Individual gallery (portraits, events, nature, street) |
| `/about` | Bio, stats, services |
| `/contact` | Contact form + social links |
| `/book` | Session types + Cal.com booking placeholder |

### Design
- **Palette:** Warm blush/rose (`#fff0f3` bg, `#e8657a` accent) on white
- **Fonts:** Playfair Display (headings) + Inter (body)
- **Style:** Clean/minimal with rounded, bubbly elements

---

## Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 14 (App Router) | Static export (`output: "export"`) |
| Styling | Tailwind CSS | Custom colors in `tailwind.config.ts` |
| Hosting | AWS Amplify | Manual zip deploy or Git-connected |
| CMS *(pending)* | Sanity | Mobile Studio app for photo management |
| Contact form *(pending)* | Formspree | Free tier (50 submissions/month) |
| Booking *(pending)* | Cal.com | Free tier, unlimited event types |
| Images *(pending)* | Sanity CDN | Free up to 10GB |

---

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build & Deploy (Manual Zip)

```bash
npm run build
# Generates out/ as a static export

cd out && zip -r ../lolasphotography-deploy.zip . && cd ..
# Upload lolasphotography-deploy.zip to Amplify console
```

**Amplify console steps:**
1. New app → Deploy without Git provider
2. Upload `lolasphotography-deploy.zip`
3. Domain management → add `lolasphotography.kevinpankow.com`

---

## Placeholder Content to Swap Before Showing

- `[Your City]` → appears in `app/page.tsx` and `app/about/page.tsx`
- Social handles (`@lolakphoto`) → `app/contact/page.tsx` and `components/Footer.tsx`
- Camera body (`Sony A7 IV`) → `app/about/page.tsx`
- Pricing on `/book` → `app/book/page.tsx`
- Bio copy → `app/about/page.tsx`

---

## Production Roadmap

Everything below is **not yet built**. When ready to go to production, use the resumption prompt in the next section.

### What needs to happen

1. **Sanity CMS setup**
   - Create free Sanity project
   - Define schemas: `gallery`, `photo`, `siteSettings`
   - Replace `lib/mockData.ts` with Sanity client queries
   - Switch from `output: "export"` to ISR so content updates don't require a manual redeploy
   - Lola manages everything from the Sanity Studio mobile app

2. **Real photos**
   - Replace all `picsum.photos` placeholder images with Lola's actual work
   - Upload via Sanity Studio (no AWS access needed)

3. **Contact form (Formspree)**
   - Create free account at formspree.io
   - Add `action="https://formspree.io/f/YOUR_ID"` to the form in `app/contact/page.tsx`
   - Set `method="POST"`

4. **Booking (Cal.com)**
   - Create free Cal.com account
   - Set up event types: Mini Session, Portrait Session, Event Coverage
   - Replace the placeholder in `app/book/page.tsx` with the Cal.com embed snippet

5. **Switch Amplify to Git-connected deploy**
   - Connect Amplify to `cantsaymyabcs/lolasphotography` on GitHub
   - Amplify auto-rebuilds on every push
   - Add Sanity webhook → triggers Amplify rebuild when Lola publishes new content

6. **Custom domain**
   - Register a domain for Lola (e.g. `lolakphoto.com`, ~$12/yr)
   - Point it to Amplify via CNAME

7. **Environment variables**
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - Set these in Amplify console under Environment variables

---

## Resumption Prompts

Use these to pick up exactly where we left off in a new conversation.

---

### Prompt 1 — Full production build (do everything)

> I have a photography portfolio site at **cantsaymyabcs/lolasphotography** that was built as a mockup and is deployed at lolasphotography.kevinpankow.com on AWS Amplify. I need to wire it up for production.
>
> The stack is: **Next.js 14 (App Router), Tailwind CSS, AWS Amplify hosting**.
>
> Here's what needs to happen, in order:
> 1. **Sanity CMS** — set up a Sanity project with schemas for `gallery` and `photo`. Replace `lib/mockData.ts` with live Sanity queries. Switch the Next.js config from `output: "export"` to ISR (revalidate on-demand) so content updates go live without a manual redeploy.
> 2. **Formspree** — wire the contact form in `app/contact/page.tsx` to a Formspree endpoint. I'll provide the endpoint ID.
> 3. **Cal.com** — replace the booking placeholder in `app/book/page.tsx` with a real Cal.com embed. I'll provide the Cal.com username/link.
> 4. **Amplify Git-connected deploy** — switch from manual zip deploys to a Git-connected Amplify app pointed at the `main` branch of `cantsaymyabcs/lolasphotography`. Add a Sanity webhook that triggers an Amplify rebuild when content is published.
> 5. **Environment variables** — tell me exactly what to set in the Amplify console.
>
> Before starting, ask me for: the Formspree endpoint ID, Cal.com username, and whether Lola has a final domain name yet.

---

### Prompt 2 — Just Sanity CMS

> I have a Next.js 14 photography portfolio at **cantsaymyabcs/lolasphotography**. It currently uses static mock data in `lib/mockData.ts` (TypeScript, types `Photo` and `Gallery`). I need to replace that with **Sanity CMS**.
>
> The data shape is: galleries have a `slug`, `title`, `description`, `coverImage`, and an array of `photos`. Each photo has an `src`, `alt`, `caption`, `width`, and `height`.
>
> Please: set up the Sanity schemas to match this shape, replace `lib/mockData.ts` with a Sanity client, update all pages that import from `lib/mockData.ts` (`app/page.tsx`, `app/portfolio/page.tsx`, `app/portfolio/[slug]/page.tsx`), and switch from `output: "export"` to ISR with on-demand revalidation via a Sanity webhook.

---

### Prompt 3 — Just contact form + booking

> I have a Next.js 14 photography portfolio at **cantsaymyabcs/lolasphotography** deployed on AWS Amplify. I need to wire up two things:
>
> 1. **Contact form** (`app/contact/page.tsx`) — connect it to **Formspree**. The form has fields: first name, last name, email, subject (select), message. I'll give you the Formspree endpoint ID when we start.
> 2. **Booking page** (`app/book/page.tsx`) — replace the `<!-- Cal.com placeholder -->` section with a real **Cal.com** inline embed. I'll give you the Cal.com username when we start.
>
> For the contact form, also add a success/error state so the user sees feedback after submitting (currently it has no feedback).

---

### Prompt 4 — Switch to Git-connected Amplify + auto-deploy

> I have a Next.js 14 static export site at **cantsaymyabcs/lolasphotography** currently deployed to AWS Amplify via manual zip upload. I need to switch to a **Git-connected Amplify deploy** so it auto-deploys on push to `main`.
>
> The site uses `output: "export"` in `next.config.mjs` and has an `amplify.yml` at the repo root already configured. Walk me through connecting the GitHub repo to Amplify, and update `amplify.yml` if anything needs to change. Also explain how to set up a **Sanity webhook** to trigger a rebuild when Lola publishes new content in Sanity Studio.
