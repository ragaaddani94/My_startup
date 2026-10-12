# RaghuTech Career Education Website

Static HTML/CSS/JavaScript website starter for free learning resources and paid services.

## Pages
- `index.html` — home page and free resources
- `courses.html` — Python course outlines and suggested launch pricing
- `services.html` — resume support, mock interviews, career guidance, Python classes
- `contact.html` — enquiry/lead collection form
- `thank-you.html` — optional form redirect page
- `resources/` — Python roadmap, interview checklist, resume checklist
- `styles.css`, `script.js` — styling and front-end behaviour

## Suggested launch prices (INR)
These are starting suggestions, not market guarantees:
- Python Foundations: ₹1,499 / 4-week pilot
- Python + FastAPI: ₹2,499 / 4-week pilot
- Python Interview Sprint: ₹999 / 2 weeks
- Resume review: ₹499
- Mock interview: ₹499 / 30–45 minutes
- Career guidance: ₹399 / 30 minutes
- Python class pilot batch: ₹1,999 / 4 weeks

Confirm duration, syllabus, deliverables, scheduling, refunds/rescheduling, and batch start date before taking payments. Do not promise job placement or interview outcomes.

## IMPORTANT: Configure enquiry delivery before publishing
The forms currently use the placeholder:
`https://formsubmit.co/YOUR_EMAIL@example.com`

1. Replace `YOUR_EMAIL@example.com` in `index.html` and `contact.html` with an email address you control.
2. Replace the `_next` URL in `index.html` with the actual deployed `thank-you.html` URL after deployment, or remove the `_next` field to use FormSubmit's default confirmation.
3. Deploy and submit a test enquiry. FormSubmit may email a confirmation link to activate delivery.
4. Test on mobile and desktop and check spam/junk folders.
5. FormSubmit is a third-party form handler. Review its terms/privacy handling before using it. For more control, use a FastAPI backend and database later.

## Deploy to Vercel
1. Extract the ZIP and upload all files and folders to a GitHub repository.
2. Open Vercel, choose **Add New → Project**, and import the repository.
3. Select **Other** as framework preset; leave build command and output directory blank for this static site.
4. Deploy and test every page and the enquiry form.
5. To update the existing `raghutech.vercel.app`, import or connect the repository to the existing Vercel project only if you intend to replace that site's current content. Otherwise create a separate project.
6. Add a custom domain later through Vercel project settings if you own one.

## Current limitations
This is a static site. It does not include admin login, course video hosting, payments, automated scheduling, CRM, or a database. Those can be added in a later phase with FastAPI/MongoDB or a trusted external service.
