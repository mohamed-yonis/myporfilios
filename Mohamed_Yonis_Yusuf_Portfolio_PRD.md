# Product Requirements Document (PRD)
# Personal Portfolio Website — Mohamed Yonis Yusuf

**Document version:** 1.0  
**Status:** Ready for implementation  
**Product type:** Personal portfolio and professional profile website  
**Primary owner:** Mohamed Yonis Yusuf  
**Professional title:** Full-Stack Developer | Instructor  
**Technology stack:** HTML5, Tailwind CSS, Vanilla JavaScript

---

## 1. Product Overview

The product is a modern, responsive personal portfolio website for **Mohamed Yonis Yusuf**, a Full-Stack Developer and Instructor. It will present his professional profile, technical skills, education, work experience, projects, achievements, interests, and contact details.

The website will act as a professional online identity and a digital portfolio for recruiters, employers, clients, students, and potential collaborators. It should make it easy for visitors to understand Mohamed's background, review his work, access his GitHub profile, and contact him.

The first release should be a polished single-page website with section-based navigation. The code should be structured so that additional projects and experience can be added easily.

## 2. Product Goals

1. Establish a clear and credible professional online presence.
2. Showcase real projects and provide links to live work and source code.
3. Present professional experience as a Full-Stack Developer and instructor.
4. Highlight frontend, backend, database, and collaboration skills.
5. Present education, bootcamps, workshops, and hackathon achievements.
6. Make contact information easy to find.
7. Provide a downloadable CV.
8. Deliver a high-quality experience on desktop, tablet, and mobile devices.

## 3. Target Audiences

- **Recruiters and employers:** Review professional experience, education, and skills.
- **Potential clients:** Understand services and inspect completed work.
- **Developers and collaborators:** Review projects and GitHub repositories.
- **Students and learners:** Learn about Mohamed's teaching and mentoring experience.
- **Technology communities:** Review participation in workshops, challenges, and hackathons.

## 4. Source-of-Truth Personal Profile

The personal information in this section is taken from the supplied two-page CV. Where the CV does not provide a detail, the website must not invent it.

### 4.1 Identity and professional summary

- **Full name:** Mohamed Yonis Yusuf
- **Professional title:** FullStack Developer | Instructor
- **CV summary:** Highly motivated Full Stack Web Developer with over two years of professional experience in designing and developing dynamic web applications. A dedicated educator passionate about mentoring the next generation of developers. Proven success in collaborative tech challenges and hackathons, with a strong commitment to continuous learning and self-development.

### 4.2 Contact information

- **Phone:** +252 616 689 824
- **Email:** zakimoha104@gmail.com
- **Location:** Radeel-Deynile
- **GitHub:** https://github.com/mohamed-yonis
- **Existing portfolio:** https://my-portfolio-va5p.vercel.app/

The location should be displayed as supplied unless Mohamed chooses to provide a more specific or different public location. Do not expose additional private location details.

### 4.3 Education

| Institution | Period | Qualification / status |
|---|---|---|
| AL-WADAN SCHOOL | 2016–2018 | Primary school |
| DARUL KARIIM SCHOOL | 2018–2021 | Secondary school |
| SALAAM UNIVERSITY | 2021–Current (as stated in CV) | Current |
| RISE ACADEMY | 2023 | Full-Stack Development |

The CV does not specify a degree title or graduation date for Salaam University. Do not infer either.

### 4.4 Professional experience

**Full Stack Lecturer — Sombright Academy**

The CV identifies Mohamed as a Full Stack Lecturer at Sombright Academy. The CV does not provide employment dates or a detailed list of duties. The portfolio may describe the role using this title and organization, but must not invent dates, student counts, or responsibilities.

The CV also describes more than two years of professional experience designing and developing dynamic web applications. Do not assign exact employment dates unless Mohamed supplies them.

### 4.5 Technical skills

**Frontend development**
- HTML
- CSS
- JavaScript
- React.js

**Backend development**
- Node.js
- Express.js
- MongoDB

**Additional technical skills**
- Git
- RESTful APIs

**Other / soft skills**
- Web development
- Instructing
- Problem solving
- Team collaboration
- Teaching

The CV lists Tailwind CSS in its technologies section. Include Tailwind CSS as a technology.

### 4.6 Technologies listed in the CV

- HTML
- CSS
- Tailwind CSS
- JavaScript
- React.js
- Node.js
- Express.js
- MongoDB
- Git
- GitHub

The requested portfolio itself must be built with HTML5, Tailwind CSS, and Vanilla JavaScript. React.js may be listed as one of Mohamed's skills, but must not be used to build this portfolio.

### 4.7 Projects

**Sombright Academy Website**
- **Project name:** Sombright Academy Website
- **Description from CV:** A responsive, feature-rich website for academic purposes.
- **Project image:** To be supplied or selected from actual project screenshots.
- **Live URL:** Not specified in the CV.
- **Repository URL:** Not specified in the CV.

Do not invent a live URL, repository, feature list, or technical implementation details for this project.

**Additional projects**
- The CV directs visitors to see more projects on GitHub.
- **GitHub profile:** https://github.com/mohamed-yonis

The portfolio should provide a link to the GitHub profile and allow individual projects to be added later after their details have been verified.

**Existing portfolio**
- https://my-portfolio-va5p.vercel.app/

This is listed as the existing portfolio link in the CV. It may be retained as a reference or replaced by the new portfolio URL after deployment.

### 4.8 Challenges, workshops, and achievements

**Ramdaan Coding Challenge — 2023**
- Result: Winners.
- CV description: Mohamed participated in the Ramadan coding bootcamp at MTI Institute in 2023, and his team were the winners.

**Winner of the Mogadishu Tech Summit Hackathon — 2024**
- Achievement: Winner.
- Host: Irise Hub.

**BILE Initiative Workshop — 2024**
- Hosted by: Tabarak ICT, Hormuud Salaam Foundation, and Somali Ren.

Present these items accurately. Do not add rankings, award categories, certificates, or event dates beyond the year stated in the CV.

### 4.9 Training and bootcamps

**Frontend Bootcamps — 2022–2023**
- Institution: Salaam University.

### 4.10 Languages

- Somali
- English

The CV does not state proficiency levels. Do not assign labels such as fluent, native, or advanced without confirmation.

### 4.11 Interests and hobbies

- Mentoring and teaching coding to beginners.
- Continuous self-learning to explore advanced technologies.
- Participating in hackathons and technology community events.

### 4.12 References — privacy note

The CV includes a professional reference:

- **Name:** Eng Ismail Abdulahi
- **Position:** Deputy Dean of IT at Salaam University
- **Phone:** +252 615 131 190

**Privacy requirement:** Do not publish the reference's phone number or personal details on the public portfolio by default. Add a reference section only if Mohamed has permission and explicitly chooses to publish it. A safer public statement is: “Professional references available upon request.”

---

## 5. Website Scope and Information Architecture

### 5.1 Release 1: Single-page portfolio

The first release should contain these sections:

1. Navigation bar
2. Hero / introduction
3. About me
4. Skills and technologies
5. Professional experience
6. Projects
7. Education and training
8. Achievements, challenges, and workshops
9. Languages and interests
10. Contact
11. Footer

Use anchor links and smooth scrolling to navigate between sections.

### 5.2 Suggested navigation

- Home
- About
- Skills
- Experience
- Projects
- Education
- Achievements
- Contact

Include a prominent **Download CV** action if the current CV PDF is placed in the project assets.

## 6. Functional Requirements

### FR-01: Navigation

The website shall:
- Display the owner's name or a simple personal wordmark.
- Provide links to the main page sections.
- Use a sticky navigation bar on larger screens.
- Provide a mobile hamburger menu.
- Close the mobile menu after a navigation link is selected.
- Smooth-scroll to the selected section.
- Indicate the currently active section where practical.
- Include a visible contact call-to-action.

### FR-02: Hero section

The hero section shall introduce Mohamed using verified CV information.

**Suggested content:**

> Hello, I'm Mohamed Yonis Yusuf.  
> Full-Stack Developer | Instructor  
> I build dynamic web applications and support the next generation of developers through teaching and mentoring.

This is proposed website copy based on the CV, not a claim of additional experience.

Include:
- Name and professional title.
- Short introduction.
- Profile photograph, using the supplied CV portrait only if the owner wants it reused.
- “View Projects” button.
- “Contact Me” button.
- GitHub link.
- Download CV button, when the PDF asset is available.

### FR-03: About section

Display the CV's professional summary in a readable, concise layout.

Include:
- More than two years of professional experience, as stated in the CV.
- Dynamic web application development.
- Teaching and mentoring interest.
- Collaboration in technology challenges and hackathons.
- Continuous learning and self-development.

Do not add unsupported claims, client names, or numerical achievements.

### FR-04: Skills section

Group skills into clear categories:

| Category | Skills |
|---|---|
| Frontend | HTML, CSS, JavaScript, React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Development tools | Git, GitHub |
| API development | RESTful APIs |
| Professional skills | Teaching, instructing, team collaboration, problem solving |

Use icons or text labels. Skill bars or percentages are optional, but should not be used unless Mohamed supplies genuine proficiency ratings.

### FR-05: Experience section

Create a clean experience timeline or card for:

**Full Stack Lecturer — Sombright Academy**

The card should show the title and organization. Dates and detailed responsibilities should be omitted until provided.

A separate summary may mention the CV's statement of over two years of professional experience in designing and developing dynamic web applications. Do not imply that all of this experience was necessarily at Sombright Academy.

### FR-06: Projects section

The initial featured project shall be:

**Sombright Academy Website**
- Description: A responsive, feature-rich website for academic purposes.
- Category: Web Development.
- Image: Use a genuine screenshot supplied by Mohamed.
- Live demo: Show only when a verified URL is provided.
- Source code: Show only when a verified repository URL is provided.

Also provide a **More projects on GitHub** link to:
https://github.com/mohamed-yonis

Project cards should be data-driven so additional verified projects can be added without rebuilding the layout.

Each future project may support:
- Project title.
- Short description.
- Category.
- Screenshot or thumbnail.
- Technologies used.
- Live demo URL.
- GitHub repository URL.
- Optional project detail view.

Do not fabricate projects or project links.

### FR-07: Education section

Show the four education entries from the CV:
- AL-WADAN SCHOOL — 2016–2018 — Primary school.
- DARUL KARIIM SCHOOL — 2018–2021 — Secondary school.
- SALAAM UNIVERSITY — 2021–Current (as stated in CV).
- RISE ACADEMY — 2023 — Full-Stack Development.

Also show:
- Frontend Bootcamps — Salaam University — 2022–2023.

Use a timeline or stacked cards. Keep the distinction between formal education and bootcamp training clear.

### FR-08: Achievements and workshops

Create cards or a timeline for:
- Ramdaan Coding Challenge — 2023 — Winners; participated in the Ramadan coding bootcamp at MTI Institute and the team won.
- Mogadishu Tech Summit Hackathon — 2024 — Winner; hosted by Irise Hub.
- BILE Initiative Workshop — 2024 — Hosted by Tabarak ICT, Hormuud Salaam Foundation, and Somali Ren.

### FR-09: Languages and interests

Display languages:
- Somali
- English

Do not display proficiency levels unless confirmed.

Display interests:
- Mentoring and teaching coding to beginners.
- Continuous self-learning.
- Participating in hackathons and technology community events.

### FR-10: Contact section

Display the CV contact information:
- Email: zakimoha104@gmail.com
- Phone: +252 616 689 824
- Location: Radeel-Deynile

Provide links where supported:
- Email link using `mailto:`.
- Phone link using `tel:`.
- GitHub profile link.

A contact form should contain:
- Full name.
- Email address.
- Subject.
- Message.

The form must:
- Validate required fields.
- Validate email format.
- Show a submitting state.
- Show success or error feedback.
- Submit through a configured service such as Formspree or EmailJS.

Do not claim that a form sends messages until its service endpoint and configuration have been set up and tested. Do not place private API keys in frontend JavaScript.

### FR-11: CV download

Provide a Download CV button when the CV PDF is included in the website assets. Use a clear filename such as `Mohamed-Yonis-Yusuf-CV.pdf`.

### FR-12: Footer

Include:
- Mohamed Yonis Yusuf.
- Full-Stack Developer | Instructor.
- Quick navigation.
- GitHub link.
- Email link.
- Copyright year generated dynamically with JavaScript.

---

## 7. UI/UX and Visual Design Requirements

### 7.1 Design direction

Create a premium, modern, clean, professional portfolio. The visual identity should support a software developer and instructor rather than look like a generic business template.

**Recommended direction:** Dark navy / charcoal background with electric-blue accents, white typography, subtle gradients, and restrained motion.

### 7.2 Suggested design tokens

| Design element | Suggested value |
|---|---|
| Main background | Deep navy or charcoal |
| Surface / cards | Slightly lighter dark neutral |
| Primary accent | Electric blue |
| Secondary accent | Soft violet, used sparingly |
| Main text | White / near-white |
| Secondary text | Cool light gray |
| Typography | Inter or Poppins |
| Card radius | 12–20px |
| Borders | Subtle low-contrast borders |
| Motion | Short, smooth, non-distracting transitions |

These are design recommendations, not requirements from the CV. Maintain accessible color contrast.

### 7.3 Layout principles

- Use a consistent spacing scale.
- Maintain clear heading hierarchy.
- Keep paragraphs readable and concise.
- Use real project screenshots rather than unrelated stock images.
- Avoid excessive animations and decorative effects.
- Make buttons and links visually recognizable.
- Ensure content remains readable on narrow screens.
- Do not overcrowd the hero section.

### 7.4 Responsive breakpoints

Use Tailwind CSS responsive utilities to support:
- Mobile phones.
- Tablets.
- Laptops.
- Large desktop screens.

The mobile layout must be designed intentionally, not merely compressed from desktop.

---

## 8. Interactions and JavaScript Behavior

Implement the following with Vanilla JavaScript:

1. Mobile menu open/close.
2. Smooth section navigation.
3. Active navigation state.
4. Project rendering from a JavaScript data array.
5. Optional project category filtering when multiple projects exist.
6. Optional project details modal when enough project information is available.
7. Subtle scroll-reveal effects, respecting reduced-motion preferences.
8. Back-to-top button.
9. Contact form validation and submission state.
10. Dynamic copyright year.
11. Optional theme toggle, if it can be implemented accessibly.

Every visible button and interactive element must perform its stated action. Do not leave decorative controls that appear functional but do nothing.

---

## 9. Technology and Implementation Constraints

### Required stack

- **HTML5:** Semantic page structure.
- **Tailwind CSS:** Styling, layout, and responsive utilities.
- **Vanilla JavaScript:** Interaction and dynamic content.
- **Lucide Icons:** Optional icon set.
- **Google Fonts:** Optional web typography.

### Explicit restrictions

- Do not use React to build this portfolio.
- Do not use Vue or Angular.
- Do not use Bootstrap.
- Do not introduce a frontend framework.
- Keep the implementation straightforward and maintainable.

### Tailwind CSS setup

Use a proper Tailwind CSS build workflow for production. Do not rely on the Tailwind Play CDN for the final production deployment. Document the setup and build commands in the README.

---

## 10. Suggested Project Structure

```text
mohamed-yonis-portfolio/
│
├── index.html
├── README.md
├── package.json
├── tailwind.config.js
├── postcss.config.js
│
├── src/
│   └── input.css
│
├── dist/
│   └── output.css
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── projects.js
│   └── contact.js
│
└── assets/
    ├── images/
    │   ├── profile/
    │   └── projects/
    ├── icons/
    └── cv/
        └── Mohamed-Yonis-Yusuf-CV.pdf
```

The final structure may be adjusted to match the chosen Tailwind build setup. Avoid maintaining duplicate CSS files if they are not needed.

---

## 11. Suggested Project Data Structure

Use JavaScript data objects to make the project list easy to maintain.

```javascript
const projects = [
  {
    id: 1,
    title: "Sombright Academy Website",
    category: "Web Development",
    description:
      "A responsive, feature-rich website for academic purposes.",
    image: "assets/images/projects/sombright-academy.webp",
    technologies: [],
    liveUrl: "",
    githubUrl: ""
  }
];
```

The empty technology and URL fields must remain empty until verified details are supplied. Do not display empty links or pretend that a demo or repository exists.

---

## 12. Non-Functional Requirements

| Area | Requirement |
|---|---|
| Performance | Fast initial load and optimized assets |
| Responsiveness | Usable on mobile, tablet, and desktop |
| Accessibility | Semantic HTML, keyboard navigation, visible focus states, labels |
| SEO | Descriptive title, meta description, heading structure, social preview metadata |
| Security | Validate form input and keep service secrets off the client |
| Compatibility | Current Chrome, Edge, Firefox, and Safari |
| Maintainability | Separate content, structure, styles, and behavior |
| Images | Use optimized formats such as WebP where appropriate |
| Motion | Respect `prefers-reduced-motion` |
| Reliability | No broken links, missing images, or nonfunctional controls |

### Suggested page metadata

**Title:** Mohamed Yonis Yusuf | Full-Stack Developer & Instructor

**Description:** Portfolio of Mohamed Yonis Yusuf, Full-Stack Developer and Instructor. Explore his skills, experience, projects, education, and technology achievements.

---

## 13. SEO and Social Sharing

Implement:
- Unique page title.
- Meta description.
- Viewport metadata.
- Theme color.
- Open Graph title, description, and image.
- Twitter card metadata.
- Descriptive image alt text.
- Favicon.
- Canonical URL after the production domain is confirmed.

Do not invent a new production domain. Update canonical and social metadata after deployment.

---

## 14. Testing Requirements

Before release, verify:

- [ ] Navigation links scroll to the correct sections.
- [ ] Mobile menu opens, closes, and works with keyboard navigation.
- [ ] All CV details are accurately represented.
- [ ] GitHub profile link opens correctly.
- [ ] Email and telephone links work.
- [ ] Project card uses a real project image.
- [ ] No unverified demo or repository link is shown.
- [ ] CV download works if the PDF is included.
- [ ] Contact form validates required fields.
- [ ] Contact form delivery has been tested with the configured provider.
- [ ] Layout works on mobile, tablet, and desktop.
- [ ] Images are optimized and have appropriate alt text.
- [ ] Keyboard focus is visible.
- [ ] Reduced-motion preferences are respected.
- [ ] No console errors or broken assets remain.
- [ ] Production build and deployment are successful.

---

## 15. Development Phases

### Phase 1 — Planning and setup
- Create the project structure.
- Configure Tailwind CSS.
- Establish typography, colors, spacing, and reusable UI patterns.
- Add the verified CV content.

### Phase 2 — Main interface
- Build the navigation.
- Build the hero section.
- Add About and Skills.
- Add Experience and Projects.
- Add Education and Achievements.
- Add Languages, Interests, and Contact.
- Build the footer.

### Phase 3 — Functionality
- Implement mobile navigation.
- Implement section navigation and active states.
- Render project data.
- Add appropriate interactions.
- Implement contact form validation and provider integration.
- Add CV download.

### Phase 4 — Quality assurance
- Test responsive layouts.
- Check accessibility and keyboard behavior.
- Check all links and images.
- Test form delivery.
- Optimize performance and metadata.

### Phase 5 — Deployment
- Create a production build.
- Deploy to the selected hosting provider.
- Configure the final domain if available.
- Verify the live website and contact form.

---

## 16. Acceptance Criteria

The portfolio is ready for release when:

- [ ] It presents Mohamed Yonis Yusuf accurately as a Full-Stack Developer and Instructor.
- [ ] It includes all relevant, verified CV information.
- [ ] It contains the required portfolio sections.
- [ ] It uses HTML5, Tailwind CSS, and Vanilla JavaScript.
- [ ] It does not use a frontend framework.
- [ ] It works on mobile, tablet, and desktop.
- [ ] It links to the correct GitHub profile.
- [ ] It presents the Sombright Academy Website without inventing missing details.
- [ ] It includes education, training, achievements, and workshops.
- [ ] Contact details are correct.
- [ ] The contact form works if enabled.
- [ ] The CV download works if the PDF is included.
- [ ] No unsupported experience, qualifications, project claims, or statistics are added.
- [ ] The deployed site passes the testing checklist.

---

## 17. Master AI Coding Prompt

Act as a senior frontend developer and professional UI/UX designer. Build a complete, premium, responsive personal portfolio website for **Mohamed Yonis Yusuf**, whose professional title is **Full-Stack Developer | Instructor**.

### Technology requirements
Use only:
- HTML5
- Tailwind CSS
- Vanilla JavaScript

You may use Lucide Icons and Google Fonts. Do not use React, Vue, Angular, Bootstrap, or another frontend framework.

### Personal content requirements
Use the verified information in this PRD. Include:
- Mohamed's professional summary and contact details.
- His education at AL-WADAN SCHOOL, DARUL KARIIM SCHOOL, SALAAM UNIVERSITY, and RISE ACADEMY.
- His Full Stack Lecturer role at Sombright Academy.
- His skills: HTML, CSS, JavaScript, Tailwind CSS, React.js, Node.js, Express.js, MongoDB, Git, GitHub, and RESTful APIs.
- The Sombright Academy Website project.
- His GitHub profile: https://github.com/mohamed-yonis
- The Ramdaan Coding Challenge 2023 team win.
- The 2024 Mogadishu Tech Summit Hackathon win hosted by Irise Hub.
- The 2024 BILE Initiative Workshop.
- Frontend Bootcamps at Salaam University (2022–2023).
- Somali and English languages.
- His interests in mentoring, self-learning, and technology community events.

Do not invent employment dates, degrees, project URLs, repository URLs, project features, proficiency levels, or statistics. Do not publish the professional reference's private phone number.

### Required sections
1. Responsive navigation.
2. Hero.
3. About.
4. Skills.
5. Experience.
6. Projects.
7. Education and training.
8. Achievements and workshops.
9. Languages and interests.
10. Contact.
11. Footer.

### Design requirements
Create a premium and professional design with a dark navy or charcoal background, electric-blue accents, clean typography, subtle gradients, balanced whitespace, refined cards, and restrained animations. Ensure excellent responsive behavior and accessible contrast.

### Functional requirements
Implement a mobile navigation menu, smooth scrolling, active section navigation, project data rendering, working GitHub and email links, CV download when the PDF is supplied, contact form validation, clear form feedback, and accessible interactions.

Use real project images only. Do not create fake screenshots or pretend that missing project links exist. If a detail or asset is missing, use a clearly identified placeholder that can be replaced.

### Code quality
Write clean, maintainable code. Keep HTML, Tailwind CSS, and JavaScript organized. Include setup and production build instructions in README.md. Test every visible control and verify the responsive layout.

Build the complete working website, not just a static mockup.

---

## 18. Information Still Needed Before Final Publication

The CV does not provide the following details. Request them from Mohamed before publishing the corresponding content:

1. A current profile photo, if the CV photo should not be reused.
2. The verified live URL and repository URL for the Sombright Academy Website, if available.
3. Names, descriptions, screenshots, and links for any additional featured projects.
4. Employment dates and a short list of responsibilities or achievements for the Sombright Academy lecturer role.
5. The exact degree or program and expected graduation date at Salaam University, if these should be shown.
6. A current CV PDF intended for public download.
7. Confirmation of the public location wording.
8. Confirmation of the contact-form delivery provider and destination email.
9. Confirmation before publishing any reference details.

**Important content rule:** The supplied CV is the source of truth for the personal profile. Keep missing details blank or marked for confirmation rather than inventing them.
