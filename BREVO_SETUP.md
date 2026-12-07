# Lead magnet + waitlist: Brevo setup

The site has four opt-ins that add contacts to Brevo:

| Page | Brevo list | What the visitor gets |
|---|---|---|
| `/surveillance-report-template`, plus a popup 4 seconds after landing on any `/learn` page | **Report Kit** | The PDF right away on the page, plus a copy by email. A one-click "add me to the waitlist" button after signup. |
| `/video-mistakes-checklist` (the page to share in posts and ads), plus a homepage section ("You got the shot. So why does the file keep coming back?"), not a popup | **Video Checklist** | The *7 Costly Video Mistakes* PDF right away, plus a copy by email, then a link to the free trial. |
| `/cases` (old `/waitlist` redirects here) | **App Waitlist** (Investigation Flow Cases) | A welcome email, then progress updates. |
| Homepage popup (4 seconds after landing, homepage only) | **Discount** | A 20% off code for any plan (first month, first year, or Lifetime), **by email only** (never shown on the site). |

The forms post to `app/api/subscribe/route.ts`, which calls Brevo's
`POST /v3/contacts` with your API key on the server. The key never reaches the browser.

---

## 1. One-time Brevo setup (about 20 minutes)

1. **Authenticate your sending domain.** Brevo → Settings → Senders, Domains & Dedicated IPs →
   Domains → add `investigationflow.com` and add the DKIM, DMARC, and Brevo code DNS records it
   gives you. Without this, emails land in spam. Use a sender like `yourname@investigationflow.com`.
   Mail from a person's name gets more replies than mail from `noreply`.
2. **Create the lists.** Contacts → Lists → Create a list:
   - `Report Kit`
   - `Video Checklist`
   - `App Waitlist`
   - `Discount`

   Open each list and note its **ID** (the number in the URL or the list table).
3. **Create the ROLE attribute.** Contacts → Settings → Contact attributes → Add a new attribute:
   name `ROLE`, type **Text**. (The waitlist form requires it. Values are the four choices, and
   "Other" is saved as `Other: <what they typed>`, so segment with "starts with Other". If the
   attribute is missing, signups still work, they just won't have a role saved.)
4. **Create an API key.** Settings (top right) → SMTP & API → API Keys → Generate a new API key.
   Copy it right away; Brevo shows it only once.

## 2. Environment variables

Add these to `.env` locally and to Vercel (Project → Settings → Environment Variables,
Production + Preview), then redeploy:

```
BREVO_API_KEY=xkeysib-...
BREVO_REPORT_KIT_LIST_ID=3
BREVO_VIDEO_CHECKLIST_LIST_ID=6
BREVO_WAITLIST_LIST_ID=4
BREVO_DISCOUNT_LIST_ID=5
```

If any are missing, the form shows "Signups are temporarily unavailable" and the server
log says which variable to set. The video checklist page and section, the `/learn` kit popup and the
discount popup stay hidden until their list variable is set, so visitors never see a form
that can't work.

The popups share one component (`components/TimedPopup.tsx`): one popup per page, 4 seconds
after landing, closed only by the X or Escape, snoozed for a day after closing and never shown
again after a signup. The PDFs' copy, covers and files are set in `LEAD_MAGNETS` in
`lib/leads.ts`. Use `<LeadMagnetPopup magnet="..." />` or `<LeadMagnetSection magnet="..." />`
from `components/LeadMagnetOffer.tsx` to offer either PDF anywhere else.

The cover pictures in `public/lead-magnets/` are the PDFs' first pages. After changing a PDF:

```bash
pdftoppm -png -f 1 -l 1 -singlefile -scale-to-x 640 -scale-to-y -1 \
  public/downloads/video-mistakes-checklist.pdf public/lead-magnets/video-mistakes-checklist-cover
pdftoppm -png -f 1 -l 1 -singlefile -scale-to-x 640 -scale-to-y -1 \
  public/downloads/surveillance-report-kit.pdf public/lead-magnets/surveillance-report-kit-cover
```

## 3. Automations (the emails)

Brevo → Automations → Create an automation → **Custom**, entry point
**"Contact added to a list"**. Build one automation per list.

Personalize with `{{ contact.FIRSTNAME | default : "there" }}`.

### A. Report Kit sequence (list: Report Kit)

**Email 1, send immediately. Subject: Your Surveillance Report Kit**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> Here's your kit: [Download the Surveillance Report Kit (PDF)](https://www.investigationflow.com/downloads/surveillance-report-kit.pdf)
>
> If you only read one page, make it the phrase swaps on page 3. Rewriting opinions as
> observations is the quickest way to make a report hold up when an attorney reads it.
>
> One question: what's the most annoying part of writing your surveillance reports?
> Just hit reply. I read every answer, and they're shaping what we build next.
>
> [Your name]
> Investigation Flow

(That reply question matters more than anything else in this setup. The answers are your
product research and your marketing copy.)

**Wait 2 days → Email 2. Subject: The 3 words that get reports picked apart**

> Short tip from the kit: "easily," "obviously," and "suspicious" are opinions. Opposing
> counsel will ask how you know. Describe the movement instead:
> "bent at the waist to pick up a garden hose and returned to standing without holding onto anything."
>
> More rewrites like that on page 3 of your kit.

**Wait 3 days → Email 3. Subject: We're building something for your reports**

> We built Investigation Flow to take the pain out of surveillance video. Now we're
> building the reporting side: an app for web, iPhone, and Android where you log what you
> see in the field and it becomes a clean, objective report draft.
>
> Want early access? [Join the waitlist](https://www.investigationflow.com/cases). One click, no cost.

Add a step before Email 3: **condition "Contact is in list App Waitlist" → if yes, exit**, so
people who already joined aren't asked again.

### B. Waitlist welcome (list: App Waitlist)

**Email 1, send immediately. Subject: You're on the list**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> Thanks for joining the waitlist. You'll hear from us when there's something real to show,
> with screenshots, not hype, and you'll get access before the public launch.
>
> Two quick questions (just reply, a sentence is plenty):
> 1. Which report formats do your clients make you use?
> 2. What do you use to write reports today: Word, Google Docs, case management software, something else?
>
> [Your name]

### C. Progress updates (manual, about once a month)

Campaigns → Create → send to **App Waitlist**. A simple format that works:

- **What we shipped**, one or two screenshots
- **What's next**
- **One question** for them to reply to

Consistency matters more than polish. A short monthly email keeps the list warm until launch.

### D. 20% discount (list: Discount)

**First, create the code in Lemon Squeezy:** Store → Discounts → New discount.

- Code: something short, like `WELCOME20`
- Amount: **20%**
- Duration: **Once** (Monthly: first month only. Yearly: first year only. Lifetime: the one payment.)
- Limit to products: the **Monthly**, **Yearly**, and **Lifetime** variants. Leave team plans
  out unless you want the code to work on them too.
- Optional: an expiry date or a redemption limit

If you change the percent, also change `DISCOUNT_OFFER.percent` in `lib/leads.ts` so the
popup matches. The popup's prices come from the pricing config, so they update on their own.

**Email 1, send immediately. Subject: Your 20% off code for Investigation Flow**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> Here's your code for 20% off Investigation Flow: **WELCOME20**
>
> It works on any plan: your first month, your first year, or a Lifetime license.
> Enter it at checkout: https://www.investigationflow.com/pricing
>
> Not ready yet? The free trial gives you 25 video conversions with every feature unlocked:
> https://www.investigationflow.com/download
>
> [Your name]

**Wait 3 days → Email 2. Subject: Your 20% off is still waiting**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> Quick reminder: your code **WELCOME20** still takes 20% off any plan.
>
> If you're still timestamping clips by hand, stitching them in order and pulling stills one
> at a time after a long day in the car, that's the part Investigation Flow does for you, and
> it logs every step so you can answer "was this edited?" in writing.
>
> Use it here: https://www.investigationflow.com/pricing
>
> [Your name]

Skip Email 2 for people who already bought: see "Knowing who bought" below.

### E. Video Mistakes sequence (list: Video Checklist)

This list is people who have the video problem today, so the sequence ends at the free trial
and the discount, not the waitlist.

**Email 1, send immediately. Subject: Your 7 Costly Video Mistakes self-check**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> Here's your self-check: [Download 7 Costly Video Mistakes (PDF)](https://www.investigationflow.com/downloads/video-mistakes-checklist.pdf)
>
> It takes about 10 minutes. Answer Yes, No or Sometimes for each mistake, then check the
> scorecard on page 5.
>
> One question: which of the 7 did you answer "No" to first? Just hit reply.
>
> [Your name]
> Investigation Flow

**Wait 2 days → Email 2. Subject: The mistake adjusters notice first**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> Of the 7 mistakes, this is the one adjusters spot fastest: the time on the video doesn't
> match the time in the report.
>
> It's usually not your fault. A camera clock drifted, or it was never set after a battery
> change. But the adjuster doesn't know that. They just see two times that don't agree, and
> they start wondering what else doesn't.
>
> The 2-minute fix: check the date, time and time zone on every camera before each shift.
> It's Day 2 of the plan in your PDF.
>
> [Your name]

**Wait 2 days → Email 3. Subject: 10 hours in the car, then 2 more at the desk**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> Most investigators I talk to don't mind the surveillance. It's what comes after: renaming
> 40 clips, burning in timestamps, stitching them in order, pulling stills, stripping audio,
> exporting again because something was off.
>
> That's the part we built Investigation Flow to take off your desk. It timestamps every clip,
> stitches them in order, removes audio, pulls timestamped stills, blurs faces and plates, and
> writes an action report of every step from upload to export.
>
> Try it on a case you've already closed, so you can compare it with work you know. Your first
> 25 video conversions are free:
> https://www.investigationflow.com/download?utm_source=brevo&utm_medium=email&utm_campaign=video-checklist
>
> [Your name]

**Wait 3 days → Email 4. Subject: 20% off, if you're ready**

> Hi {{ contact.FIRSTNAME | default : "there" }},
>
> If you've tried Investigation Flow and it saved you time, here's 20% off any plan (first
> month, first year or Lifetime): **WELCOME20**
>
> https://www.investigationflow.com/pricing?utm_source=brevo&utm_medium=email&utm_campaign=video-checklist
>
> If it didn't, I'd really like to know why. Just reply.
>
> [Your name]

### Knowing who bought

Brevo doesn't know who bought in Lemon Squeezy. Until it does, people who already bought will
still get the discount reminders. To fix it later, send Lemon Squeezy's `order_created` webhook
(or a Zapier/Make zap) to add buyers to a **Customers** list, and add a step before each
sales email: **condition "Contact is in list Customers" → if yes, exit**.

### Every email

- Add UTM tags to links in emails (`utm_source=brevo&utm_medium=email&utm_campaign=<list>`) so
  Google Analytics and PostHog show which email brought people back.
- Keep them plain: no big header image, one or two links, signed by a person. Plain emails are
  less likely to land in Gmail's Promotions tab.
- Send from a person's name ("[Your name] at Investigation Flow") on your own domain, with the
  domain authenticated in Brevo (Senders, Domains → Authenticate: DKIM, DMARC).

## 4. Tracking

Each signup fires a GA4 `generate_lead` event (also sent to PostHog) with `lead_list`
set to `report-kit`, `video-checklist`, `waitlist`, or `discount`, and a `location` such as
`home_popup`, `home_section` or `report-kit_popup`. Each popup also fires `<list>_popup_shown`
and `<list>_popup_dismissed` (for example `report-kit_popup_shown`), so you can see how many
people see it, close it, or sign up. In GA4 → Admin → Events, mark `generate_lead` as a
**key event** to count it as a conversion.

## 5. Getting people to the page

Where the pages are linked on the site today:

- **Footer, every page:** "Free Report Template" and "Mobile App Waitlist".
- **Sitemap:** both pages are in `app/sitemap.ts`, so Google can find them.
- **Each other:** the kit's success screen offers the waitlist, and the waitlist's success
  screen links to the kit.
- **Homepage:** the discount popup and the video checklist section.
- **`/learn` pages:** the report kit popup.
- **Not in the top nav.** Add links there if you want more traffic.

A lead magnet only works if people see it. Cheap ways to send traffic:

- Link `/surveillance-report-template` from the end of each tutorial on `/learn` and in YouTube video descriptions.
- Post the phrase-swap examples in PI Facebook groups, LinkedIn, and forums, with the link for the full kit.
- Add the link to the email Lemon Squeezy sends existing customers.
- The page targets the search "surveillance report template", so it can rank on its own over time.

## 6. Updating the kit

The PDF is generated from `lead-magnet/surveillance-report-kit.html`. After editing it:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --no-pdf-header-footer --virtual-time-budget=10000 \
  --print-to-pdf="$PWD/public/downloads/surveillance-report-kit.pdf" \
  "file://$PWD/lead-magnet/surveillance-report-kit.html"
```

The new app's placeholder name ("Investigation Flow Reports") lives in `lib/leads.ts`, and
the feature list on `/cases` lives at the top of `app/cases/page.tsx`.
