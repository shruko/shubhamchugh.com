# SEO Course 2027 lesson authoring

Use this guide alongside the shared `$html-slides` skill. Put English on screen and Hindi or Roman Hinglish speaking cues in the presenter notes. Keep Teach Mode focused on the recorded explanation. Student forms and fuller explanations belong in Practice Mode.

## Recording layout

- Use `useRecordingCanvas` to scale the **1600×900 logical artboard** uniformly to fill a 1920×1080 capture. All desktop scenes share fixed chapter, headline, artwork and step-footer tracks.
- Change common size tokens at the top of `src/course/styles/explain.css`. Reuse `ExplainPrimitives` for papers, orbs, connectors and step navigation. Use the shared size tokens for viewport sizing. Center the dominant visual inside the shared artwork slot.
- Palette follows the room reference: charcoal `#242421`, cream `#fff8e8`, yellow `#ffda16`, ink `#24231f`. Yellow marks an active state or key phrase. Cream surfaces use dark ink. Recording and Practice themes are independent.
- Large headline, large drawing, brief labels. Prefer a few dozen visible words. Put narration, definitions and detailed cautions in notes/Practice. Keep essential uncertainty and simulation labels readable.
- Keep editable inputs and supporting panels in Practice Mode. In Teach Mode, keep website navigation and presenter controls hidden during capture. Press H to reveal the controls and reserve space for the facecam when enabled.
- The instructor’s chosen reference is the clean connected search-stage diagram. Use visuals to trace a query to a user need and a page, annotate page elements, explain a crawler access gate, or connect evidence to an improvement. Use boxes when they represent a page, result, or node.

## Choose a teaching layout

Choose the closest layout from the current course player.

| Teaching job | Existing layout | Example |
| --- | --- | --- |
| Walk through a sequence where one stage leads to the next | `TeachingProcess` for Teach, `FlowDiagram` for Practice | Reveal the stages of a page audit in order |
| Track how an object changes state | `WebsiteJourney` | Follow a page from published to discoverable |
| Compare two treatments of the same task | `TeachingComparison` | Use the same query to compare organic and paid results |
| Match an input to a decision | `TeachingIntent` | Connect a query to a user need and a suitable page |
| Explain a principle with targeted callouts | `TeachingConcepts` | Point out the parts of a page that clarify its purpose |
| Show a model answer, then let learners try | `ActionPlanStory` in Teach and the exercise in Practice | Walk through one useful page change, then ask students to propose their own |

When a layout fits but its example is tied to Video 01, pass the new content through a typed scene payload. Keep the existing layout and reveal behavior.

## Reuse existing implementation

Use the relevant files below.

| Need | Source |
| --- | --- |
| Lesson registration, headings, steps, notes | `src/course/data/lessons.ts` |
| Short recording copy | `src/course/data/teaching.ts` |
| Mode, shortcuts, URL progress, fullscreen | `src/course/components/lesson/LessonPlayer.tsx` |
| Uniform canvas fitting | `src/course/components/lesson/useRecordingCanvas.ts` |
| Scene/step/replay/playback state | `src/course/components/lesson/PresentationController.ts` |
| Cancellable reveals and path drawing | `src/course/components/lesson/AnimatedScene.tsx` |
| Shared objects/footer | `src/course/components/lesson/ExplainPrimitives.tsx` |
| Scene registration and Practice content | `src/course/components/lesson/scenes.tsx` |
| Worked teaching visuals | `WebsiteJourney`, `TeachingComparison`, `TeachingIntent`, `TeachingConcepts`, `TeachingProcess`, `ActionPlanStory` in the same component directory |
| Connected stage diagram | `src/course/components/lesson/FlowDiagram.tsx` |
| Geometry, palette, and site styles | `src/course/styles/explain.css`, `src/course/styles/studio.css`, `src/course/styles/global.css` |

Follow the [lesson registration steps](../README.md#update-the-seo-course) when adding a lesson or a new scene kind.

Use the course’s Astro, React, Motion, and SVG stack. Use React Flow for connected diagrams. Keep progression manual through the shared `data-reveal` and `data-draw` animation lifecycle and cancel earlier animations on navigation. Preserve reduced motion, native control keys, and saved Practice answers. Previous restores the prior state. Replay repeats the current step. Reset returns to step 1.

## Course accuracy

Verify changed SEO claims against current Google Search Central documentation. Teach discovery as a separate beat and describe crawling, indexing, and serving as Google’s three main stages. Present crawling, indexing, ranking, and inclusion or citation in AI answers as possibilities. Label simulations and include performance figures or official ranking criteria only when supported by sources.

WinkSend and TechnoFizi are **both the instructor’s websites**. Use these two sites for the paired case study. For each one, connect the query, the user’s need, and a suitable page. Show an automation setup or product explanation for WinkSend, where rankings are still developing. Use TechnoFizi for an informational problem and label the proposed article as conceptual unless you verify it is live.

## Lean finishing workflow

Inspect the affected states at 1920×1080 and in the actual recording viewport, then run one final production build. For cosmetic work, keep validation to that visual review and build. Run focused logic and type checks for behavior or API changes or when diagnosing an error. Check other modes and sizes when affected.

After browser viewport previews, clear device/viewport emulation before handing back the browser. Confirm the footer fits the actual visible window; a forced taller viewport can crop the user's capture even when layout measurements pass.

Run the personal site locally and open the relevant edition under `/seo-course/`. The course player and the written lesson pages are built with the rest of the site.
