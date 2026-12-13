# Admin Portal Wireframe Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a clean, lightweight, single-file HTML/Tailwind CSS interactive wireframe viewer for the Mini-ERP Admin Portal with module sections and state switchers.

**Architecture:** A single self-contained `index.html` file embedding Tailwind CSS (CDN), Lucide icons / SVG, and vanilla JavaScript for reactive tab navigation, state toggling (Populated, Empty, Loading), and responsive breakpoint preview.

**Tech Stack:** HTML5, Tailwind CSS, JavaScript, Lucide Icons.

**Spec:** `C:\Users\USER\Documents\own\erp-bake\wireframes\admin-portal-wireframe-prompt.md` and `repos/erp-api/admin-portal-design.md`.

## Global Constraints

- Must be a single standalone HTML file for instant browser loading.
- Must use Tailwind CSS for styling matching the shadcn/ui design spec.
- Must support switching between core modules: Dashboard, User Management, Settings, Billing.
- Must support state switching: Populated, Empty, Loading for wireframes.

## Review Focus

1. **State Responsiveness**: Ensure empty and loading states render correctly without breaking layout.
2. **Navigation UX**: Switching modules and states should be instantaneous without page reloads.
3. **Tailwind Consistency**: Color palette and typography should reflect professional SaaS clean corporate styling.

---

### Task 1: Single-File HTML Wireframe Shell & Layout

**Files:**
- Create: `admin-wireframe.html`

**Interfaces:**
- Consumes: Tailwind CSS CDN, Lucide/SVG icons.
- Produces: Complete HTML shell with sidebar navigation, top toolbar, and main viewport area.

- [ ] **Step 1: Create `admin-wireframe.html` with Tailwind setup and basic layout structure**
- [ ] **Step 2: Implement sidebar module navigation (Dashboard, User Management, Settings, Billing)**
- [ ] **Step 3: Implement top toolbar with state switcher (Populated, Empty, Loading) and responsive preview toggle**
- [ ] **Step 4: Verify the HTML file opens and renders cleanly in browser/test**

### Task 2: Implement Wireframe Sections & Dynamic Content Renderer

**Files:**
- Modify: `admin-wireframe.html`

**Interfaces:**
- Consumes: Module selection state and wireframe variant state.
- Produces: Rendered wireframe cards for Dashboard, User Management, Settings, and Billing in Populated, Empty, and Loading states.

- [ ] **Step 1: Add Dashboard wireframe templates (KPI cards, stats table, quick actions) for all 3 states**
- [ ] **Step 2: Add User Management wireframe templates (User list table, invite modal, role badges) for all 3 states**
- [ ] **Step 3: Add Settings wireframe templates (General, Branding, Security tabs) for states**
- [ ] **Step 4: Add Billing wireframe templates (Subscription plans, invoice history, payment method) for states**
- [ ] **Step 5: Wire up JavaScript reactivity to dynamically switch views and states instantly**

### Task 3: Polish, Verification, and Delivery

**Files:**
- Modify: `admin-wireframe.html`

**Interfaces:**
- Consumes: Interactive HTML/JS components.
- Produces: Final verified wireframe deliverable.

- [ ] **Step 1: Perform visual check of all modules and states across breakpoints**
- [ ] **Step 2: Commit changes to git**
- [ ] **Step 3: Send file deliverable to user**
