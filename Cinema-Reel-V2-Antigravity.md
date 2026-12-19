# Gowtham — Phase 05.3 | Cinema Reel V2

Implement in the existing local portfolio only. Read Cinema-Reel-V2.html as a visual and interaction reference when provided. Do not iframe, copy its inline base64 assets, header branding or global CSS into the site. Reuse the existing navigation, section spacing, fonts, stack, animation lifecycle and public/projects WebPs. Preserve approved Home, About, Skills and current performance. Inspect existing routes and project ID mappings. Replace the previous Projects UI completely. Do not publish, push or advance to the next phase.

## Reel

Keep one #projects section, a compact Selected work heading, jet black background and a soft pool of the current project colour fading to black. The 16:10 centre image is sharp, approximately 44svh high capped by 51vw width. The two neighbouring covers recede in perspective on each side at about 82% scale, 30–34° Y rotation and 50% opacity. Place accessible round arrow controls at mid-height either side of the active screen. No additional lists, grids, autoplay or project dropdown. Below show index / 10, category, Individual or Team, a tightly tracked large title, a single concise summary, one cherry-red View case study action and ten short clickable progress marks. Use one shared active index. Arrows, keyboard, horizontal swipes, side-cover clicks and marks select projects. The active cover and CTA open the case study. Wrap 10 to 01. Animate transform/opacity smoothly and update title and image atomically. Keep keyboard handling scoped. Preserve natural vertical scrolling, touch zoom, visible focus and reduced motion. Make the primary action visible on a typical laptop. Mobile centre cover about 77vw. Render only the nearby images and lazy-load detail assets.

## Highest priority — full case study

Give each project its own navigable page with back/refresh support and a shareable route. Use the existing router or a compatible namespaced hash. On close restore reel position, selection and focus. Use a compact sticky top bar with Back to reel, desktop jump links (Overview, Challenge, Workflow, Engineering), index and a thin red progress line. Set the document title and move focus to the new heading. No popup except for zooming screenshots.

1. Dark cinematic opening. At desktop use 42:53 columns with 5% gap, 90% container capped at 1450px. Left is a small red category label, bold balanced project heading with red full stop, summary, Visit website and GitHub links. Right is the actual uncropped screenshot with zoom action, named caption and four numbered selectors below. Provide meaningful labels, active states, touch swiping, a fullscreen image dialog with zoom/fit, next, previous, arrow keys, Escape and focus restoration. Keep portrait screens contained, no distortion. Below the hero add a restrained single line of facts showing institution or project name, role and stack.
2. The challenge. Put the project-specific question in large type beside its explanatory paragraph. No card borders.
3. How it works. Switch to a warm smoke-white band for contrast. Pair a real screenshot with three numbered interactive steps. All three explanations remain visible. Selecting a step updates the related image, original caption and red active marker. The last list in each guide contains the zero-based image indices for the three steps. Some steps intentionally share a related reference screen. Never suggest that a screenshot proves a backend behaviour. Use the full masked original only. On narrow phones keep the preview adjacent to the chosen step where practical.
4. Return to a dark surface with a subtle cherry glow. Present the engineering decision, technical explanation and a larger outcome statement. End with a next-project link, thumbnail and arrow, cycling back to Placement after Computer Centre.
5. On tablet and mobile stack the content, remove the jump links if needed, keep Back accessible and prevent clipping. Respect reduced motion, cleanup and existing smooth scrolling. No new animation loops or bulky dependencies.

## Data and checks

Merge the supplied project records into the app by ID. Keep order, roles, links, image captions and complete case study text. No invented metrics or individual team contributions. Keep institution only where supplied. Null live links on 04 and 07 must display Campus network only. Respect existing repository privacy. No election project, priority tiers or evidence labels. Full titles should be available to screen readers. Preserve all privacy masks.

Run available build, lint and tests. At 1440, 1366, 768, 390 and 360 widths check the reel, detail page, sticky nav, swipe, zoom, Back, refresh, keyboard, deep links, scrolling, missing assets and reduced motion. Confirm all 10 projects, 30 workflow choices and 40 images. Check existing sections for regressions. Report results and limitations. Provide desktop and mobile screenshots of the reel and a complete case study. Wait for manual approval.

## Workflow guide in project order

```js
[
['Prepare student records','Run the drive','Track offers',[2,2,3]],
['Choose a pack','Reserve inventory','Process the order',[2,3,0]],
['Find a department','Manage content','Publish résumés',[0,2,3]],
['Prepare the exam','Import questions','Review results',[2,2,3]],
['Plan allocations','Support mentees','Report progress',[3,3,2]],
['Onboard faculty','Maintain a dossier','Publish the CV',[0,2,3]],
['Link applications','Take the exam','Rank candidates',[2,0,3]],
['Set a goal','Map the learning path','Practise and review',[0,2,3]],
['Register as a donor','Coordinate a request','Monitor availability',[3,0,2]],
['Choose a service','Enter application details','Prepare the form',[0,3,3]]
]

```

## Project records

```json
[
  {
    "id": "periyar-university-placement-portal",
    "title": "Campus Placement & Recruitment",
    "fullTitle": "University Campus Placement & Recruitment Management Portal",
    "category": "Recruitment",
    "role": "Individual",
    "institution": "Periyar University",
    "stack": [
      "React",
      "Express",
      "Prisma",
      "MySQL"
    ],
    "live": "https://periyaruniversity.ac.in/placement_centre/",
    "github": "https://github.com/HG12265/periyar-university-placement-centre",
    "summary": "Students can follow applications and offers while the placement cell manages each recruitment drive.",
    "highlights": [
      "Check eligibility before a drive",
      "Record attendance and track selections",
      "Apply the two-offer rule when managing offers"
    ],
    "images": [
      "/projects/01-placement/01-cover.webp",
      "/projects/01-placement/02-mobile.webp",
      "/projects/01-placement/03-admin.webp",
      "/projects/01-placement/04-student.webp"
    ],
    "captions": [
      "Placement portal",
      "Mobile landing page",
      "Placement cell dashboard",
      "Student dashboard"
    ],
    "lines": [
      "Campus",
      "Placement"
    ],
    "question": "How do you enforce a two-offer limit when two offers arrive together?",
    "problem": "Students need to know which drives they can attend. Coordinators need the same eligibility, attendance and offer history when they update a student’s record. A decision made during one drive can change eligibility for the next.",
    "steps": [
      "Coordinators preview imported student records and correct invalid rows before onboarding.",
      "The placement cell schedules a drive, alerts eligible students and records attendance by registration number.",
      "Students follow applications and offers. Staff can review selections and generate batches of résumés with portfolio links."
    ],
    "decision": "Enforcing the two-offer limit",
    "engineering": "Two requests can both read the same offer count before either saves. The portal checks the limit inside a MySQL transaction that locks the relevant record. The next update waits and checks the latest count before accepting another offer.",
    "outcome": "The placement cell can trace a student’s path from registration to a signed offer, while the student sees their own application status.",
    "lead": 0
  },
  {
    "id": "bharath-delight-foods",
    "title": "Bharath Delight Foods",
    "fullTitle": "Bharath Delight Foods — E-Commerce",
    "category": "E-commerce",
    "role": "Individual",
    "institution": null,
    "stack": [
      "React",
      "TypeScript",
      "Express",
      "MongoDB"
    ],
    "live": "https://www.bharathdelightfoods.com/",
    "github": "https://github.com/HG12265/bharath-delight-foods",
    "summary": "Shoppers can compare products, choose a pack size and check out with PhonePe.",
    "highlights": [
      "Search the catalogue and compare variants",
      "Reserve stock for 15 minutes during checkout",
      "Reconcile payment updates through webhooks"
    ],
    "images": [
      "/projects/02-bharath-delight/01-cover.webp",
      "/projects/02-bharath-delight/02-mobile.webp",
      "/projects/02-bharath-delight/03-shop.webp",
      "/projects/02-bharath-delight/04-product.webp"
    ],
    "captions": [
      "Storefront",
      "Mobile storefront",
      "Product catalogue",
      "Product variants"
    ],
    "lines": [
      "Bharath",
      "Delight Foods"
    ],
    "question": "What happens to the last jar while a shopper pays?",
    "problem": "A product can have several pack sizes. A customer selecting 500 ml needs the right price and stock for that pack even when another shopper is checking out at the same time.",
    "steps": [
      "Customers compare variants, see applicable offers and add the selected pack to their cart.",
      "Checkout applies eligible coupons and reserves the selected stock for 15 minutes while the shopper pays through PhonePe.",
      "Payment status checks and webhooks update the order. Staff can handle fulfilment and generate GST invoices."
    ],
    "decision": "Holding stock while payment is pending",
    "engineering": "Reserving inventory only after payment could sell the same item twice. A transaction reserves the specific variant at checkout, and an expiry worker releases abandoned reservations. Decimal128 keeps the pricing calculations consistent across discounts and invoices.",
    "outcome": "A shopper can move from a pack-size choice to an order, and staff can follow that transaction through to invoicing.",
    "lead": 3
  },
  {
    "id": "periyar-university-department-portal",
    "title": "Departments & Faculty Résumés",
    "fullTitle": "University Department Portal & Automated Faculty Resume System",
    "category": "Academic publishing",
    "role": "Team",
    "institution": "Periyar University",
    "stack": [
      "Next.js",
      "TypeScript",
      "Express",
      "MySQL"
    ],
    "live": "https://periyaruniversity.ac.in/dept/",
    "github": "https://github.com/HG12265/periyar-university-department-page",
    "summary": "A public department directory connects university visitors with the pages and faculty résumés maintained by staff.",
    "highlights": [
      "Browse schools and departments",
      "Update department content in the admin workspace",
      "Generate faculty résumés as PDFs"
    ],
    "images": [
      "/projects/03-departments/01-cover.webp",
      "/projects/03-departments/02-mobile.webp",
      "/projects/03-departments/03-management.webp",
      "/projects/03-departments/04-faculty-resumes.webp"
    ],
    "captions": [
      "Schools and departments",
      "Mobile directory",
      "Department management",
      "Faculty résumé management"
    ],
    "lines": [
      "University",
      "Departments"
    ],
    "question": "How can a department update a website and a faculty résumé from structured records?",
    "problem": "Visitors need to compare programmes, find syllabi and read faculty profiles. Department editors also need to maintain those details without rebuilding a page or manually reformatting every résumé.",
    "steps": [
      "Visitors choose a school and department, then explore programmes, faculty and facilities in dedicated tabs.",
      "Authorised editors update structured fields and tables through the content management system.",
      "Faculty records across 13 academic categories feed the PDF generator. Visitors can read documents directly in the browser."
    ],
    "decision": "Keeping résumé data available",
    "engineering": "The résumé workflow also relies on older records. A database access layer checks the availability of the legacy database and can fall back to the primary connection pool. The public page can keep using the same request format.",
    "outcome": "Departments maintain structured academic pages and generate printable faculty documents from the same publishing workflow.",
    "lead": 0
  },
  {
    "id": "phd-entrance-portal",
    "title": "Ph.D. Entrance Examination",
    "fullTitle": "University Ph.D. Entrance Examination Portal",
    "category": "Examinations",
    "role": "Team",
    "institution": "Periyar University",
    "stack": [
      "React",
      "FastAPI",
      "MySQL",
      "Docker"
    ],
    "live": null,
    "github": "https://github.com/HG12265/phd-entrance-portal",
    "summary": "A campus examination portal supports Tamil text, mathematical notation and diagrams in the same test.",
    "highlights": [
      "Prepare questions with diagrams",
      "Autosave candidate answers",
      "Review exam status and results"
    ],
    "images": [
      "/projects/04-phd-entrance/01-cover.webp",
      "/projects/04-phd-entrance/02-mobile.webp",
      "/projects/04-phd-entrance/03-dashboard.webp",
      "/projects/04-phd-entrance/04-result.webp"
    ],
    "captions": [
      "Candidate sign-in",
      "Mobile sign-in",
      "Exam administration",
      "Result card"
    ],
    "lines": [
      "Ph.D.",
      "Entrance Exam"
    ],
    "question": "How do Tamil questions, equations and diagrams survive the move from Excel to an exam screen?",
    "problem": "An entrance question may contain Unicode Tamil, older Baamini text, a formula and an embedded illustration. A missing symbol or diagram can change the question a candidate sees.",
    "steps": [
      "Exam staff configure sessions and import candidate records and department question banks.",
      "The importer extracts diagrams. The exam view handles Tamil text and renders mathematical notation with MathJax.",
      "Candidates answer timed questions with autosave. Administrators can monitor sessions and review results."
    ],
    "decision": "Preserving diagrams and notation",
    "engineering": "Some spreadsheet illustrations use EMF or WMF formats that browsers cannot reliably display. The importer converts those drawings to PNG while keeping them associated with their questions. The timed exam also detects interruptions and resynchronises its timer.",
    "outcome": "The university can administer a mixed-format exam on its campus network and review candidate results in the same portal.",
    "lead": 2
  },
  {
    "id": "academic-mentor-mentee-platform",
    "title": "Mentor–Mentee Management",
    "fullTitle": "Department Mentor-Mentee Management System",
    "category": "Student support",
    "role": "Individual",
    "institution": "Periyar University",
    "stack": [
      "React",
      "Express",
      "MySQL"
    ],
    "live": "https://periyaruniversity.ac.in/mentor/",
    "github": "https://github.com/HG12265/Mentor-Mentee-Management-System",
    "summary": "Departments can preview student assignments before pairing mentees with faculty mentors.",
    "highlights": [
      "Import student records from Excel",
      "Preview mentor workloads before allocation",
      "Generate individual and department PDF reports"
    ],
    "images": [
      "/projects/05-mentor-mentee/01-cover.webp",
      "/projects/05-mentor-mentee/02-mobile.webp",
      "/projects/05-mentor-mentee/03-dashboard.webp",
      "/projects/05-mentor-mentee/04-mentors.webp"
    ],
    "captions": [
      "Portal home",
      "Mobile home",
      "Department dashboard",
      "Faculty mentors"
    ],
    "lines": [
      "Mentor &",
      "Mentee"
    ],
    "question": "How can a department head manage a whole cohort and still mentor individual students?",
    "problem": "A department head may also be a mentor. Reviewing the department’s workload and recording a conversation with one student require different views and different access to records.",
    "steps": [
      "Coordinators import student records and preview proposed mentor allocations before confirming them.",
      "Mentors open their own mentee lists, review academic records and schedule meetings.",
      "The department can review workloads and generate PDF reports for individual students or the department."
    ],
    "decision": "One account, two responsibilities",
    "engineering": "The interface separates My Mentoring from Department Management. The server checks both the user’s role and their relationship to the requested record, so someone with two responsibilities can work in the appropriate context.",
    "outcome": "The same person can review cohort allocations and follow up with assigned students without switching accounts.",
    "lead": 2
  },
  {
    "id": "gf-ims",
    "title": "Guest Faculty Dossiers",
    "fullTitle": "Guest Faculty Information & Academic Dossier Management System",
    "category": "Faculty administration",
    "role": "Individual",
    "institution": "Periyar University",
    "stack": [
      "React",
      "TypeScript",
      "Express",
      "MySQL"
    ],
    "live": "https://periyaruniversity.ac.in/guestfaculty/",
    "github": "https://github.com/HG12265/guest-faculty-info-system",
    "summary": "Guest faculty can maintain academic records and choose what to publish through an opt-in academic CV.",
    "highlights": [
      "Onboard guest faculty",
      "Attach certificates to academic records",
      "Export accreditation reports in Excel, PDF or CSV"
    ],
    "images": [
      "/projects/06-guest-faculty/01-cover.webp",
      "/projects/06-guest-faculty/02-mobile.webp",
      "/projects/06-guest-faculty/03-profile.webp",
      "/projects/06-guest-faculty/04-public-profile.webp"
    ],
    "captions": [
      "Faculty administration",
      "Mobile sign-in",
      "Personal profile",
      "Academic CV preview"
    ],
    "lines": [
      "Guest Faculty",
      "Dossiers"
    ],
    "question": "How can private records support a public academic CV?",
    "problem": "Qualifications, publications and teaching experience matter to both the institution and its visitors. Personal contact information and supporting certificates need a different level of access.",
    "steps": [
      "An administrator creates a faculty account and associates it with the correct department.",
      "Faculty members update academic records and attach supporting PDF certificates.",
      "Faculty can opt into a printable public CV. Administrators prepare accreditation exports in PDF, Excel or CSV."
    ],
    "decision": "Keeping thirteen modules consistent",
    "engineering": "Thirteen academic modules share field definitions and Zod validation rules. Those definitions keep forms and exports consistent. The public CV excludes private contact fields, so publishing a profile does not expose the complete dossier.",
    "outcome": "A faculty member can maintain one academic record for internal reporting and selectively publish a professional profile.",
    "lead": 0
  },
  {
    "id": "pu-entrance-portal",
    "title": "PG Entrance & Counselling",
    "fullTitle": "University PG Entrance Exam & Counselling Portal",
    "category": "Admissions",
    "role": "Team",
    "institution": "Periyar University",
    "stack": [
      "React",
      "FastAPI",
      "MySQL",
      "Docker"
    ],
    "live": null,
    "github": "https://github.com/HG12265/pu-entrance-portal",
    "summary": "The admissions workflow connects entrance exams with merit ranking and counselling allocation.",
    "highlights": [
      "Retry unsaved exam answers",
      "Resolve tied scores during ranking",
      "Allocate seats during counselling"
    ],
    "images": [
      "/projects/07-pg-entrance/01-cover.webp",
      "/projects/07-pg-entrance/02-mobile.webp",
      "/projects/07-pg-entrance/03-dashboard.webp",
      "/projects/07-pg-entrance/04-result.webp"
    ],
    "captions": [
      "Candidate sign-in",
      "Mobile sign-in",
      "Admissions dashboard",
      "Exam submission and score"
    ],
    "lines": [
      "PG Entrance",
      "& Counselling"
    ],
    "question": "How does a saved exam answer become part of a counselling decision?",
    "problem": "Candidates may apply to several programmes. Their exam responses need to survive temporary network interruptions, and admissions staff need a consistent way to rank candidates and allocate seats.",
    "steps": [
      "Staff import applications and link records for candidates applying to several courses.",
      "Candidates complete a timed exam. The browser queues unsaved answers during an interruption and retries them before submission.",
      "The portal combines undergraduate and entrance marks with equal weight, applies tie-breaking rules and supports counselling allocation."
    ],
    "decision": "Retrying answers before submission",
    "engineering": "The browser keeps pending answers locally and retries delivery after a connection failure. Before submission it attempts to flush the queue. During counselling, linked applications let the allocation process check for conflicting seats across courses.",
    "outcome": "Admissions staff can follow a candidate through the exam, merit list and seat allocation within the campus network.",
    "lead": 2
  },
  {
    "id": "learnmate-ai",
    "title": "LearnMate AI",
    "fullTitle": "LearnMate — AI-Powered Career Roadmap & Study Lab",
    "category": "AI learning",
    "role": "Individual",
    "institution": null,
    "stack": [
      "React",
      "FastAPI",
      "MongoDB"
    ],
    "live": "https://the-learnmate.vercel.app/",
    "github": "https://github.com/HG12265/Learnmate",
    "summary": "Learners can turn a career goal into a personal roadmap and practise each milestone in a study lab.",
    "highlights": [
      "Identify skill gaps",
      "Generate a learning path",
      "Track assessment progress on the learner dashboard"
    ],
    "images": [
      "/projects/08-learnmate/01-cover.webp",
      "/projects/08-learnmate/02-mobile.webp",
      "/projects/08-learnmate/03-roadmap.webp",
      "/projects/08-learnmate/04-dashboard.webp"
    ],
    "captions": [
      "Learning platform",
      "Mobile study labs",
      "Career roadmap",
      "Learner dashboard"
    ],
    "lines": [
      "LearnMate",
      "AI"
    ],
    "question": "How does a career goal turn into a lesson someone can start today?",
    "problem": "Two learners targeting the same role may have very different starting skills and preferred languages. A useful roadmap has to explain what to practise next and how to check progress.",
    "steps": [
      "An onboarding questionnaire captures education, current skills, target role and language.",
      "The roadmap organises modules into five phases. Learners can move between a timeline and a grid.",
      "Study labs combine explanations, examples, practice tasks and quizzes. The dashboard records completed milestones."
    ],
    "decision": "Handling unpredictable AI output",
    "engineering": "A generated response can be readable text yet unusable by a structured interface. The service requests structured JSON, normalises formatting and retries with another model when needed. A predefined fallback can supply content if generation fails.",
    "outcome": "A learner can follow a skill gap into a study session, practise a task and revisit the roadmap to see what comes next.",
    "lead": 2
  },
  {
    "id": "lifedrop-ai",
    "title": "LifeDrop AI",
    "fullTitle": "LifeDrop AI — Smart Blood Donation & Matching Platform",
    "category": "Blood donation",
    "role": "Individual",
    "institution": null,
    "stack": [
      "React",
      "Express",
      "MongoDB",
      "Capacitor"
    ],
    "live": "https://life-drop-ai.vercel.app/",
    "github": "https://github.com/HG12265/LifeDrop-AI",
    "summary": "A donor matching platform brings availability, location and blood requests into one workflow.",
    "highlights": [
      "Register donors and availability",
      "Find nearby matches for a request",
      "Review blood bank inventory"
    ],
    "images": [
      "/projects/09-lifedrop/01-cover.webp",
      "/projects/09-lifedrop/02-mobile.webp",
      "/projects/09-lifedrop/03-inventory.webp",
      "/projects/09-lifedrop/04-donor-registration.webp"
    ],
    "captions": [
      "Donation platform",
      "Mobile home",
      "Blood inventory",
      "Donor registration"
    ],
    "lines": [
      "LifeDrop",
      "AI"
    ],
    "question": "How can a requester find nearby donors without exposing a public contact list?",
    "problem": "A blood request has a location and a blood group. Potential donors also have changing availability. Publishing a raw directory would reveal contact details without answering who might be available nearby.",
    "steps": [
      "Donors register and manage their availability. Requesters enter the hospital location and request details.",
      "The matching service considers blood group, availability and distance to identify potential contacts.",
      "Requesters can follow the request while blood bank staff review inventory in a separate workspace."
    ],
    "decision": "Matching without exposing a directory",
    "engineering": "The platform computes distance using the Haversine formula and masks phone numbers in the matching experience. The app helps coordinate potential contacts. Medical staff remain responsible for screening and final compatibility decisions.",
    "outcome": "The interface connects a location-based request with potential donors while keeping inventory management separate.",
    "lead": 0
  },
  {
    "id": "periyar-computer-centre-portal",
    "title": "Common Computer Centre",
    "fullTitle": "Periyar University Common Computer Centre Portal",
    "category": "Campus IT",
    "role": "Individual",
    "institution": "Periyar University",
    "stack": [
      "React",
      "Vite",
      "Print CSS"
    ],
    "live": "https://periyaruniversity.ac.in/computer-centre/",
    "github": "https://github.com/HG12265/Computer_Centre",
    "summary": "Students and staff can prepare campus IT requests online and print them on the university’s existing forms.",
    "highlights": [
      "Choose LAN, Wi-Fi or email services",
      "Enter application details online",
      "Align printed values with official form templates"
    ],
    "images": [
      "/projects/10-computer-centre/01-cover.webp",
      "/projects/10-computer-centre/02-mobile.webp",
      "/projects/10-computer-centre/03-about.webp",
      "/projects/10-computer-centre/04-services.webp"
    ],
    "captions": [
      "Centre home",
      "Mobile home",
      "About the centre",
      "IT services"
    ],
    "lines": [
      "Computer",
      "Centre"
    ],
    "question": "How do online entries land inside the right boxes on an official printed form?",
    "problem": "Campus IT applications have established layouts. A name or network identifier that shifts across a printed line can make a completed form difficult to process.",
    "steps": [
      "A visitor chooses a LAN, Wi-Fi or university email service and reviews the relevant form.",
      "Conditional fields collect the details for that service and check inputs such as phone numbers and network identifiers.",
      "The applicant previews the document, then prints the completed form or downloads the original template."
    ],
    "decision": "Printing to a fixed template",
    "engineering": "The print view positions entered values against coordinates calibrated for each template. Print-specific CSS removes navigation and other website elements so the application can retain its official layout.",
    "outcome": "Students and staff can prepare the paperwork online and take a completed copy into the university’s existing application process.",
    "lead": 0
  }
]
```
