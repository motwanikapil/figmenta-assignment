

FIGMENTA  —  TECHNICAL SCREENING

**Admission Test**

AI-Powered Full-Stack Developer Intern

Remote  —  India

────────────────────────────────────────────────────────────────────────────────

Document version: 1.0

Date: February 2026

Classification: Confidential

# **General Instructions**

## **Overview**

This is a timed practical test for candidates applying to the AI-Powered Full-Stack Developer Intern position at Figmenta. The test evaluates your ability to build a working application under time constraints using modern web technologies.

Read the brief carefully, build the application, and submit your work via google form.

## **Rules**

1. **Time limit: 2 hours** from the moment you receive this email. Late submissions are automatically disqualified.

2. **AI tools are allowed and encouraged.** Use any AI coding assistant you prefer (ChatGPT, Claude, Copilot, Codeium, Cursor, or any other). Free-tier tools are sufficient to complete both versions.

3. **Language / framework:** Use any programming language and framework you are comfortable with. No restrictions. The test is stack-agnostic.

4. **Work alone.** This is an individual assessment. Do not collaborate with other candidates or share the brief.

5. **Do not publish** your solution on public repositories until the selection process is complete.

## **Submission Requirements**

Reply to the email containing this brief with the following:

| Item | Format | Required |
| :---- | :---- | :---- |
| Source code | GitHub private repo (invite figmenta-dev) OR .zip attachment | Yes |
| README.md | Inside the repo root. Must contain: setup instructions, tech stack used, AI tools used, time spent, any assumptions made. | Yes |
| Live demo OR screen recording | Deployed URL (Vercel, Netlify, Railway, Render, etc.) OR a screen recording (max 3 min) showing the app working. | Yes |

## **Selection Criteria**

The top 3 candidates will be selected based on the following weighted criteria:

| Criterion | Weight | Description |
| :---- | :---- | :---- |
| Speed | 30% | Faster valid submissions rank higher. Timestamp of the Form submission is the reference. |
| Correctness | 35% | All required features work as specified. Edge cases are handled. No critical bugs. |
| Presentation | 10% | Clean README, clear code structure, consistent naming. Professional delivery. |
| Code Quality | 25% | Readable code, separation of concerns, no unnecessary complexity. |

**Tiebreaker:** if two candidates score equally, the faster submission wins.

## **What We Are NOT Evaluating**

* Visual design or pixel-perfect UI. Functional and clean is enough.

* Which AI tool you used. We care about the result, not the tool.

* Which framework or language you chose. Pick what you know best.

* Whether you deployed to a paid hosting service. Free tiers are fine.

## **Brief**

Build a Bookmark Manager web application with a REST API backend and a frontend client.

### **Backend Requirements**

Build a REST API that supports the following:

| Endpoint | Method | Description |
| :---- | :---- | :---- |
| GET /bookmarks | GET | Return all bookmarks. Support optional query parameter ?tag=value to filter by tag. |
| POST /bookmarks | POST | Create a new bookmark. Required fields: url, title. Optional: description, tags (array of strings). |
| PUT /bookmarks/:id | PUT | Update an existing bookmark by ID. |
| DELETE /bookmarks/:id | DELETE | Delete a bookmark by ID. |

**Data model:**

| Field | Type | Constraints |
| :---- | :---- | :---- |
| id | string | number | Auto-generated unique identifier. |
| url | string | Required. Must be a valid URL. |
| title | string | Required. Max 200 characters. |
| description | string | Optional. Max 500 characters. |
| tags | string\[\] | Optional. Array of lowercase strings. Max 5 tags per bookmark. |
| createdAt | ISO 8601 datetime | Auto-generated on creation. |

Storage: use an in-memory store (array/object), a JSON file, or SQLite. No external database service is required.

### **Frontend Requirements**

1. **Bookmark list.** Display all bookmarks with title, URL (clickable), description snippet, and tags.

2. **Add bookmark form.** Fields for URL, title, description, and tags. Validate URL format and required fields before submission.

3. **Edit bookmark.** Inline or modal editing for any bookmark.

4. **Delete bookmark.** With confirmation.

5. **Filter by tag.** Click on a tag to filter the list. Show active filter state. Allow clearing the filter.

6. **Search.** A text input that filters bookmarks by title or URL in real time.

### **Technical Constraints**

* Backend and frontend must be separate processes or clearly separated in the codebase.

* The API must return JSON responses with appropriate HTTP status codes (201 for creation, 404 for not found, 400 for validation errors).

* Include at least 5 seed bookmarks so the app is not empty on first run.

* Provide a single command or script to start both backend and frontend (e.g., a start.sh script, npm concurrently, or docker-compose).

### **Bonus (not required)**

* Automatic metadata fetching: when a URL is submitted, fetch the page title automatically.

* Pagination or infinite scroll on the bookmark list.

* Dark mode toggle.

* Basic rate limiting on the API.

* Unit tests for at least 2 API endpoints.

## **Evaluation Focus**   **We are looking for:**

* A working REST API with correct status codes and validation.

* A functional frontend that consumes the API.

* Proper separation between client and server.

* Error handling on both sides (API errors surfaced to the user).

* A README with clear setup instructions and documented design choices.

An experienced developer should complete the task in **45–75 minutes**. A junior candidate with AI assistance should finish within **90–120 minutes**.

# **Appendix**

## **Recommended Free Tools**

The following tools are free and sufficient to complete either version. This list is provided for reference only; you are not required to use any of them.

| Category | Tools |
| :---- | :---- |
| Code editor | VS Code, WebStorm (free for students), Zed |
| AI assistants (free tier) | ChatGPT (free), Claude (free), GitHub Copilot (free tier), Codeium, Gemini |
| Deployment | Vercel (free), Netlify (free), Render (free), Railway (free tier), GitHub Pages |
| Screen recording | OBS Studio (free), Loom (free tier), native OS tools |
| Version control | Git \+ GitHub (free private repos) |

## **FAQ**

**Q: Can I use a boilerplate or starter template?**

A: Yes. Using create-react-app, create-next-app, Vite, or any scaffold tool is allowed. Mention it in your README.

**Q: Can I use a CSS framework like Tailwind or Bootstrap?**

A: Yes, its mandatory.

**Q: What if I cannot deploy? Is a screen recording enough?**

A: Yes. A clear screen recording (max 3 minutes) showing all features working is an acceptable alternative to a live demo.

**Q: Can I use TypeScript instead of JavaScript?**

A: Yes. Use whatever you prefer.

**Q: What if I finish early? Should I add bonus features?**

A: Submitting early improves your speed score. Bonus features improve your correctness score. Prioritize based on your strategy.

**Q: My internet dropped for 20 minutes. Can I get extra time?**

A: No. The 2-hour window is strict. Plan accordingly.

────────────────────────────────────────────────────────────────────────────────

Technical support is not provided during the test window.

Good luck.

*Figmenta — www.figmenta.com*