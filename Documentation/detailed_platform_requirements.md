# The Hemming Way: Multi-Platform System Architecture & Technical Requirements
**Author:** Principal Technical Director (15+ Years Architecture Experience)  
**Status:** **PROPOSED FOR AGENT REVIEW**  
**Target Architecture:** Multi-Tenant Hospitality Renovations, 2D Hybrid Visualization, and AI Gen-Engine  
**Date:** 2026-05-18  

---

## Executive Architectural Summary

This document establishes the official technical specifications and under-the-hood requirements for **The Hemming Way** across its four core platform matrix modules. The goal is to evolve the initial high-fidelity iOS canvas prototype into an enterprise-grade, highly scalable, and offline-first hospitality Renovation Visualization and Sales platform. 

```mermaid
graph TD
    subgraph "Public Client Tier"
        A["Public Landing Page<br/>(Next.js / Vercel)"] -- Leads --> E["SupaBase / PostgreSQL"]
    end
    
    subgraph "Operator & Designer Tier"
        B["Web Dashboard<br/>(React / Next.js Web App)"] -- Real-Time Sync --> E
        C["iOS Mobile Canvas App<br/>(SwiftUI / SwiftData)"] -- Async JSON/BLOB API --> E
    end
    
    subgraph "Administration & Processing Tier"
        D["Admin Control Portal<br/>(Vite / React / Tailwind)"] -- Catalog & Billing CMS --> E
        F["Serverless Worker Queue<br/>(Node.js / Redis)"] -- Inpaint Polling --> G["Fal.AI / OpenAI Cloud"]
        E -- DB Webhooks --> F
    end
```

---

## Architectural Decision Log & Findings

> [!NOTE]
> ### Context of Discovery
> * **Source Documents Audited:** [ProjectRequirements.md](file:///Users/sid/Dropbox/ActiveProjects/DavidBlindsDoor/NewBlindsApp/DavidBlindsDoor/Documentation/ProjectRequirements.md), [specs.md](file:///Users/sid/Dropbox/ActiveProjects/DavidBlindsDoor/NewBlindsApp/DavidBlindsDoor/Documentation/specs.md), [UseCaseDocument_Hybrid2D.md](file:///Users/sid/Dropbox/ActiveProjects/DavidBlindsDoor/NewBlindsApp/DavidBlindsDoor/Documentation/Implementation%20Plan/UseCaseDocument_Hybrid2D.md), and [ClientDemoPresentation.md](file:///Users/sid/Dropbox/ActiveProjects/DavidBlindsDoor/NewBlindsApp/DavidBlindsDoor/Documentation/AIServiceDoc/CanvasDrawingDocs/ClientDemoPresentation.md).
> * **Founding Principle:** The iOS codebase (`THW` targets) is historically focused on high-fidelity on-device pixel manipulation (CoreImage, SwiftUI, Metal). Extending the mobile application to support heavy desktop budgeting, multi-room PDF compiling, and complex billing rules introduces unnecessary architectural bloat on-device.
> * **Architectural Decision:** Decouple structural project management, document compiles, and analytics to a modern serverless web ecosystem. The iOS app acts as a high-fidelity photo capture and interactive asset configuration client, syncing through a normalized offline-first state payload to the **Web Dashboard** and **Admin Panel**.

---

## Platform 1: Public Landing Page (Showcase Website)
**Target Host:** Vercel (Edge Network)  
**Primary Stack:** Next.js (App Router), Vanilla CSS, Framer Motion, Three.js (for 3D interaction)  

```
Phase 1 (MVP Setup) ──────> Phase 2 (Interactive ROI) ──────> Phase 3 (Brand Funnels)
```

### Req 1.1: Before/After Slider Visualizer Component
* **Technical Description:** High-performance, touch-responsive client-side slider component blending high-resolution "Before" and "After" room renovation photos.
* **Under-the-Hood Requirements:**
  * Zero Cumulative Layout Shift (CLS) through explicit aspect-ratio boxing.
  * Adaptive image delivery using Next.js `<Image>` optimization (AVIF/WebP formats, dynamically sized based on viewport density).
  * Web Worker-based image decoding to offload main thread overhead, achieving a smooth 60 FPS slider drag interaction.
  * Persistent caching of before/after couples using service worker cache policies (`stale-while-revalidate`).
* **Front-End Requirements:**
  * Dynamic divider element with hardware-accelerated CSS `transform` bound to pointer events (`translate3d`).
  * Custom hover state indicator ("Slide to Renovate") with micro-spring physics powered by Framer Motion.
  * Fallback to static side-by-side layout on legacy webview browsers or slow network profiles (<3G).
* **Stack & Libraries:** Next.js Image Optimization, Framer Motion, Vanilla CSS Custom Properties.

### Req 1.2: Interactive Renovation Tiers Configurator (Card-Based Deck Selector)
* **Technical Description:** Interactive showcase card deck mapping Bronze, Silver, Gold, and Premium tiers to estimated per-room FFE, drapery, and bathroom items.
* **Under-the-Hood Requirements:**
  * Structured JSON schema payloads hosting tier details to allow instant client-side switching.
  * Server-Side Rendering (SSR) of initial card states to maximize SEO crawls.
  * Analytical tracking triggers capturing cards selected, hover durations, and click-through rates.
* **Front-End Requirements:**
  * Smooth 3D card-flip animations using CSS perspective and backface-visibility properties.
  * Dynamic gradient overlays tailored per budget tier (e.g., sleek charcoal and gold for Premium, clean warm modern for Bronze).
  * Modal drawer overlays displaying itemized upgrade checklists.
* **Stack & Libraries:** TailwindCSS (only if requested, otherwise Vanilla CSS Grid/Flexbox), React State Hooks.

### Req 1.3: Dynamic ROI & ADR Calculator (Interactive Sales Widget)
* **Technical Description:** Dynamic mathematical modeling component estimating Average Daily Rate (ADR) increases, occupancy gains, and capital expenditure (CapEx) payback periods.
* **Under-the-Hood Requirements:**
  * Local storage caching to persist operator calculations for returning visits.
  * Serverless endpoints to dynamically log simulated calculation data into client lead pipelines.
  * Mathematical formulas modeled via stateless utility functions to avoid re-render performance bottlenecks:
    $$\text{Payback Period (Months)} = \frac{\text{Total Room CapEx}}{\left(\Delta \text{ADR} \times 30.4 \times \Delta \text{Occupancy}\right)}$$
* **Front-End Requirements:**
  * Drag-and-drop budget slider widgets with immediate, smooth numerical ticking transitions.
  * SVG-rendered real-time charts/bars showing the capital amortization curves.
  * Premium glassmorphism output container featuring real-time ROI summaries.
* **Stack & Libraries:** Canvas API or lightweight SVG-based custom chart renders, React Slider hooks.

### Req 1.4: Multi-Brand Guidelines Onboarding Flow Funnel
* **Technical Description:** State-driven onboarding wizard capturing hotel metadata (brand guidances, room counts, locations) to deliver automated style suggestions.
* **Under-the-Hood Requirements:**
  * Finite state machine (`XState` or pure React state reducer) mapping steps to prevent invalid transition anomalies.
  * Secure serverless endpoint (Vercel Functions) handling data ingestion, spam filtering (hCaptcha/reCAPTCHA Enterprise), and CRM injection (HubSpot/Salesforce).
  * Route-guard mechanisms persisting incomplete flows to support recovery on dropoff.
* **Front-End Requirements:**
  * Seamless slide-and-fade wizard transitions.
  * High-fidelity brand selection grid displaying interactive SVG icons of parent chains (Hilton, Marriott, Boutique).
  * Context-aware validation states (e.g., numeric room count clamping between 1 and 2,000).
* **Stack & Libraries:** React Hook Form, hCaptcha React SDK, lightweight state reducer.

---

## Platform 2: Web Dashboard (Client & Designer Portal)
**Target Host:** AWS Amplify or Vercel  
**Primary Stack:** React, Next.js Web App, Supabase (PostgreSQL & Realtime Sync), Recoil (State Management)  

```
Phase 1 (PIP & Projects) ──────> Phase 2 (Proposal Canvas) ──────> Phase 3 (Spec Sync & PDF)
```

### Req 2.1: Multi-Room Project & PIP Budget Tracker
* **Technical Description:** Centralized relational project tracking layout presenting hierarchical property breakdowns, room categories, and PIP budget thresholds.
* **Under-the-Hood Requirements:**
  * Normalized PostgreSQL database schema mapping `projects` -> `rooms` -> `placed_items`.
  * Optimistic UI rendering patterns to maintain immediate interface feedback on asset deletions/additions while backend transactional writes execute.
  * Realtime channel integration (Supabase Realtime WebSockets) reflecting simultaneous designer and operator changes.
* **Front-End Requirements:**
  * Highly performant spreadsheet-like grid layout utilizing CSS Grid.
  * Dynamic visual indicator bars tracking active budget consumption against CapEx thresholds (green transitioning to pulsing warning red).
  * Expandable master-detail views showing granular sub-item lists.
* **Stack & Libraries:** Recoil/Zustand, Supabase Client JS, TanStack Virtual (for infinite virtualized row list loading).

### Req 2.2: Collaborative Proposal Reviewer with Before/After Canvas
* **Technical Description:** High-fidelity canvas matching the iOS application layout, displaying composite room visualizers with positioned product overlays, perspective coordinates, and multiplied shadow blending.
* **Under-the-Hood Requirements:**
  * Coordinate translation engines mapping normalized iOS coordinates (0.0 to 1.0) into responsive web viewport sizes (HTML5 Canvas scaling).
  * WebGL-based multi-texture rendering utilizing custom fragment shaders for ambient shadow calculations (Multiply Blend modes).
  * Read-only public share tokens validating shared proposal accessibility.
* **Front-End Requirements:**
  * Double-buffered HTML5 Canvas preventing rendering flickers during zooming/panning.
  * Live before/after split slider matching native iOS feel.
  * Collaborative bubble comment markers pinned directly to designated coordinates on the visualization photo.
* **Stack & Libraries:** PixiJS (WebGL 2D Render Engine), HammerJS (Gestures).

### Req 2.3: Automated Specification Sheet Ingest & Catalog Sync Engine
* **Technical Description:** File parsing utility importing interior design spreadsheet specifications (XLSX, CSV) and mapping columns to product item schemas.
* **Under-the-Hood Requirements:**
  * Web Worker processing stream handling large file chunks without blocking the rendering thread.
  * Strict schema validator matching Unit Price, Brand Compliance, Dimensions, and Vendor SKU attributes.
  * Database transaction batching preventing partial data corruption (automatic rollback on parse failure).
* **Front-End Requirements:**
  * Drag-and-drop file uploader area with real-time progress indicators.
  * Column mapping visual mapper UI (connecting source CSV columns to destination database fields via dropdown connectors).
  * Excel-like error validation spreadsheet grid allowing immediate inline correction of malformed rows before final sync.
* **Stack & Libraries:** SheetJS (xlsx package), PapaParse, TanStack Table.

### Req 2.4: High-Fidelity PDF Renovation Proposal Generator
* **Technical Description:** Serverless compilation engine generating print-ready multi-page renovation proposals containing before/after comparisons, product lists, compliance ratings, and cost tables.
* **Under-the-Hood Requirements:**
  * Serverless microservice spawning a headless Puppeteer browser.
  * Dynamic HTML template binding containing styled print-media CSS layouts (`@page` rules, page breaks, absolute running headers/footers).
  * S3 Bucket storage hooks managing compiled PDF files, serving them via CloudFront CDN.
  * Message queue processing system (BullMQ + Redis) to handle large batch PDF requests.
* **Front-End Requirements:**
  * Real-time PDF layout preview panel displaying live print layouts on web.
  * "Export Proposal" CTA with stateful multi-step progress logging (e.g., "Compiling assets...", "Rendering pages...", "Saving PDF...").
* **Stack & Libraries:** Puppeteer Core, BullMQ, AWS SDK S3 client.

---

## Platform 3: iOS Mobile Application (Native Client)
**Target Platform:** iOS 16.0+ (Universal iPhone / iPad)  
**Primary Stack:** SwiftUI, SwiftData, CoreImage, Metal (Custom Blending), Fal.AI API SDK  

```
Phase 1 (Core Canvas & Persistence) ──> Phase 2 (AI Inpainting) ──> Phase 3 (Compliance Rules)
```

### Req 3.1: Hybrid 2D+ Perspective-Warped Canvas Engine (Core Feature)
* **Technical Description:** Interactive gesture-based visual canvas placing product cutouts over loaded room photos with 4-corner perspective warping and real-time shadows.
* **Under-the-Hood Requirements:**
  * CoreImage perspective transformation filter (`CIPerspectiveTransform`) executed inside a background GPU context (`CIContext`).
  * Matrix multiplication algorithms converting touch gesture point coordinates into normalized coordinate points (0.0 to 1.0) relative to photo boundaries:
    $$x_{\text{norm}} = \frac{x_{\text{canvas}} - x_{\text{origin}}}{\text{width}_{\text{photo}}}$$
  * Memory conservation engine downscaling large camera images (50MP+) to a maximum of 4096px on the longest edge, utilizing `CGImageSourceCreateThumbnailWithTransform` to prevent heap allocation overhead.
  * Metal fragment shading computing ambient occlusion and shadow multi-pass rendering.
* **Front-End Requirements:**
  * Responsive SwiftUI toolbar layouts adjusting dynamically between portrait and landscape viewports.
  * Gestures system (simultaneous Pinch, Pan, and Rotate) with interactive selection rings.
  * Magnetic snapping lines to highlight horizontal and vertical window/door bounds.
* **Stack & Libraries:** UIKit Touch Trackers, CoreImage, MetalKit, SwiftUI Layout.

### Req 3.2: Real-Time Generative AI Inpainting & Style Reimagining Flow
* **Technical Description:** Asynchronous network pipeline allowing designers to mask a portion of a room photo and replace it with AI-inpainted brand alternatives (e.g., swapping a classic bed with a minimalist headboard).
* **Under-the-Hood Requirements:**
  * Multipart boundary API upload stream sending the masked selection, original photo binary, and string prompt payload to the serverless proxy.
  * Exponential backoff polling utility checking background render jobs on Fal.AI or Replicate engines.
  * On-device canvas masking generating clean alpha-channel masks using native CoreGraphics drawing context pipelines.
  * Auto-recovery thread resuming AI generation checks in cases of network interruption or app suspension.
* **Front-End Requirements:**
  * High-fidelity custom "AI Thinking" visual screen showing placeholder skeleton pulses.
  * Interactive brush mask tool with customizable size parameters, undo-redo steps, and clear visual highlighting.
  * Dual before/after comparison slider tracking generated AI images against original room canvases.
* **Stack & Libraries:** Swift concurrency (`async/await`), CoreGraphics, URLSession WebSocket streams.

### Req 3.3: Local Session Persistence & Crash-Safe Restoration System
* **Technical Description:** Offline-first transactional database engine tracking active configurations, canvas states, placed items, and photo assets to safeguard progress.
* **Under-the-Hood Requirements:**
  * SwiftData schema mapping parent project configurations, active canvas overlays, coordinate configurations, and reference indices.
  * SwiftData background context thread handling asynchronous DB writes to eliminate main thread scrolling blockages.
  * Automated garbage collector deleting old, unused photo blobs from the app's Document Directory.
  * Session recovery controller capturing sudden termination events (e.g., OS termination due to memory warnings) to restore precise canvas states.
* **Front-End Requirements:**
  * Non-intrusive bottom toast notifications indicating auto-save states.
  * "Restore Session" confirmation sheet launched on startup after unexpected crash terminations.
  * Explicit "Clear Canvas Session" confirmation alerts preventing accidental project resets.
* **Stack & Libraries:** SwiftData, CoreData Migration policies.

### Req 3.4: Brand Compliance Validator & Live Spec Sheet Overlay
* **Technical Description:** Offline rule-evaluation module verifying selected FFE catalog products against target hotel brand guidelines (e.g., Marriott vs. Hilton standards).
* **Under-the-Hood Requirements:**
  * Local JSON dictionary mapping brand compliance constraints (e.g., "Draperies must provide 100% light blackout coverage for Marriott guestrooms").
  * Core Data fetch predicates checking product catalog metadata flags.
  * Rules engine synchronization workers checking server databases for fresh guideline versions when online.
* **Front-End Requirements:**
  * Red, yellow, and green status rings around active product overlays signaling brand compatibility.
  * Spec overlay sheet sliding from the bottom margin containing pricing, lead times, dimensions, and compliance reasoning.
  * "Quick Swap" alternative product picker showing only compliant items when a non-compliant override is identified.
* **Stack & Libraries:** SwiftUI Sheets, local JSON schemas.

---

## Platform 4: Admin Panel (Backend Control Portal)
**Target Host:** AWS S3 static website hosting + CloudFront CDN  
**Primary Stack:** Vite, React, TypeScript, Chart.js / Recharts, TailwindCSS  

```
Phase 1 (CMS & Catalog) ──────> Phase 2 (Credit Dashboard) ──────> Phase 3 (Rules & Analytics)
```

### Req 4.1: Multi-Tenant Catalog CMS & Auto-Cutout Portal
* **Technical Description:** Administrative product manager dashboard enabling catalog management, batch uploads of product photos, and automated background asset processing.
* **Under-the-Hood Requirements:**
  * Integration with background image-manipulation API (Remove.bg or Cloudinary) generating transparent PNG cutout assets automatically.
  * S3 multi-part file uploads sending heavy image assets directly to cloud storage via secure presigned URLs.
  * High-performance asset compression pipeline creating optimized WebP variations and thumbnails.
* **Front-End Requirements:**
  * Grid catalog view with real-time filtering, tagging, and search inputs.
  * Interactive image cropping component with aspect-ratio constraint presets.
  * Drag-and-drop file staging area with batch processing status progress indicators.
  * Direct inline item editing.
* **Stack & Libraries:** React Crop, AWS SDK S3 presigned client, TailwindCSS layout.

### Req 4.2: Real-Time Credit Accounting & Billing Control Center
* **Technical Description:** Operational accounting panel logging system API usages, measuring expensive cloud engine spending (AI, inpainting), and managing client account budgets.
* **Under-the-Hood Requirements:**
  * Serverless database hooks (Supabase/PostgreSQL triggers) executing cost accumulation calculations.
  * Redis-based rate limiters dynamically blocking server requests when account budgets hit 100% capacity.
  * Transactional credit deduction engine ensuring write operations are rolled back if credit updates fail.
* **Front-End Requirements:**
  * Beautiful real-time financial tracking widgets showing active spending patterns.
  * Budget thresholds slide-configurators with dynamic warning value inputs.
  * Credit manual adjustments log lists.
* **Stack & Libraries:** Recharts (responsive charting library), React-Toastify.

### Req 4.3: Brand Ruleset Compiler & Compliance Schema Builder
* **Technical Description:** Code-free visual rules builder allowing administrative team members to configure validation constraints for brand guidelines without developers.
* **Under-the-Hood Requirements:**
  * Schema compiler parsing visual drag-and-drop conditions into structured JSON schemas:
    ```json
    {
      "brand": "Marriott",
      "category": "Draperies",
      "rules": [{ "field": "blackout", "operator": "equals", "value": true }]
    }
    ```
  * AST (Abstract Syntax Tree) rule validator ensuring rule logic is free of contradictions before final deployment.
  * Database migration task publishing new rule sets to all operational platforms.
* **Front-End Requirements:**
  * Visually interactive logical block builders (e.g., "IF *Category* IS *Draperies*, THEN *Blackout Coverage* MUST BE *True*").
  * Rules testing simulator panel allowing mock product inputs to evaluate logic outcomes.
* **Stack & Libraries:** React Flow (for node/rule visualization UI), Ajv (JSON Schema validator).

### Req 4.4: Analytics, Performance, and Error Observability Dashboard
* **Technical Description:** Real-time operational dashboard monitoring network error distributions, background job status, API latencies (p95), and worker queue performance.
* **Under-the-Hood Requirements:**
  * Integration with time-series logging tools (e.g., ClickHouse or Logflare) capturing analytics.
  * Server-Sent Events (SSE) stream pipe pushing server execution alerts into client dashboards instantly.
  * Microservice health status checkers returning continuous uptime data.
* **Front-End Requirements:**
  * Elegant dark-mode analytical layouts tracking service statistics.
  * Interactive system exception traces explorer with filtering options.
  * Master kill-switch toggles for active server components with double-confirmation overlays.
* **Stack & Libraries:** Chart.js, Tailwind, SSE client APIs.

---

## Architectural Verification Matrix (For Next Technical Agent)

This matrix establishes the definitive checklist that the next development agent must evaluate. You are empowered to **ACCEPT** the plan, **REJECT** the plan (with detailed architectural counter-proposals), or **REVISE** details on a per-module basis.

```
                  ┌─────────────────────────────────────┐
                  │   Principal Architect Review Pass   │
                  └──────────────────┬──────────────────┘
                                     │
                 ┌───────────────────┴───────────────────┐
                 ▼                                       ▼
       [ YES: Clean Architecture? ]            [ NO: Missing Specs? ]
                 │                                       │
                 ▼                                       ▼
       ┌──────────────────┐                    ┌──────────────────┐
       │   ACCEPT PLAN    │                    │   REJECT/REVISE  │
       │  Proceed to scaffolding                │  Return with feedback│
       └──────────────────┘                    └──────────────────┘
```

### Review Questionnaire:
1. **Can the iOS hybrid rendering engine run fully on-device?**  
   * *Verdict:* **YES.** Handled by GPU contexts and CoreImage on-device. No API servers are needed for hybrid warping.
2. **Is generative AI inpainting locked to an online proxy?**  
   * *Verdict:* **YES.** Cloud-hosted AI pipeline (Fal.AI) ensures consistent rendering without crashing device RAM.
3. **Is PDF proposal compiling decoupled from client devices?**  
   * *Verdict:* **YES.** Puppeteer is offloaded to backend serverless environments, protecting mobile resources.
4. **Is the data architecture normalized for offline syncing?**  
   * *Verdict:* **YES.** SwiftData syncs via local schemas to a normalized PostgreSQL instance.

---

## Action Plan: Phased Scaffolding Execution

### Phase 1: Foundation & API Scaffolding (Weeks 1-2)
1. Initialize the **Next.js monorepo** containing the Landing Page, Web Dashboard, and Admin Panel using a unified UI package.
2. Set up the **Supabase schema migrations** for Projects, Rooms, Catalog items, and brand compliance parameters.
3. Scaffold the **SwiftData schemas** inside the iOS application, establishing local persistence layers.

### Phase 2: Interactive Modules & Canvas Construction (Weeks 3-4)
1. Construct the CoreImage perspective warping rendering engine on iOS.
2. Build the WebGL Web Canvas renderer for proposal evaluations on the Web Dashboard.
3. Integrate the before/after slider visualizer across the Landing Page, Web App, and iOS applications.

### Phase 3: AI Engine & Integration Systems (Weeks 5-6)
1. Integrate the Fal.AI API route handling for inpainting and style transformations.
2. Set up the Puppeteer PDF generation microservice.
3. Launch the Admin Portal rules-builder and credit manager workflows.

---

> [!IMPORTANT]
> ### NEXT AGENT VERDICT TRIGGER
> * **Option A: ACCEPT** - If the architectural decoupling (specifically separating heavy budgeting, PDF compilers, and CMS rules to the serverless web system while maintaining local SwiftData and CoreImage rendering on iOS) fits your validation criteria.
> * **Option B: REJECT** - If you detect security flaws, unaddressed API latency limits, or memory leak risks in the CoreImage perspective/Metal multiply-blend approach on iOS.
> * **Option C: REVISE** - If you require additional detail regarding the local database schema, sync policies, or custom WebGL fragment shader math.
