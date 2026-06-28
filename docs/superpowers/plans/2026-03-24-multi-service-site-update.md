# Multi-Service Site Update Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand the static marketing site from a single primary SR&ED service focus into a multi-service structure with a Services hub and two new service detail pages.

**Architecture:** Keep the existing static HTML approach and visual language. Add one new service overview page plus two new detail pages, then update homepage positioning and shared navigation/footer links so the new information architecture is discoverable from every page.

**Tech Stack:** Static HTML, Tailwind via CDN, Font Awesome, Google Fonts

---

### Task 1: Add static verification for the new information architecture

**Files:**
- Create: `scripts/validate-services.ps1`

- [ ] **Step 1: Write the failing verification script**
- [ ] **Step 2: Run the script to confirm it fails because the new pages and links do not exist yet**
- [ ] **Step 3: Keep the script as the post-change regression check**

### Task 2: Add the new Services hub and service detail pages

**Files:**
- Create: `services.html`
- Create: `build-integrate-and-modernize-the-systems-your-business-depends-on.html`
- Create: `launch-scale-and-optimize-your-international-online-business.html`

- [ ] **Step 1: Build `services.html` as the overview page for all service lines**
- [ ] **Step 2: Build `build-integrate-and-modernize-the-systems-your-business-depends-on.html` for software development, ERP implementation, and AI agent/application development**
- [ ] **Step 3: Build `launch-scale-and-optimize-your-international-online-business.html` for global e-commerce consulting and implementation**

### Task 3: Update the homepage to reflect the broader company positioning

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Update metadata and hero copy to reflect the broader service offering**
- [ ] **Step 2: Replace the two-card service section with four service cards**
- [ ] **Step 3: Add direct entry points to the new pages**

### Task 4: Refresh shared navigation and footer links

**Files:**
- Modify: `about-us.html`
- Modify: `blogs.html`
- Modify: `government-grants-and-funding-programs.html`
- Modify: `sector-specific-expertise.html`
- Modify: `index.html`
- Modify: `privacy.html`
- Modify: `scientific-research-and-experimental-development-tax-credits.html`
- Modify: `terms.html`

- [ ] **Step 1: Add `Services` to desktop and mobile navigation across the site**
- [ ] **Step 2: Expand footer service links to include the new service pages**

### Task 5: Verify the final static site state

**Files:**
- Modify: `scripts/validate-services.ps1`

- [ ] **Step 1: Run `powershell -ExecutionPolicy Bypass -File scripts/validate-services.ps1`**
- [ ] **Step 2: Confirm all expected pages exist and key cross-links resolve**
- [ ] **Step 3: Report the local run instructions to the user**
