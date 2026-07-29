# AI Workflow Comparison: Vague vs. Structured Prompting

## 1. Overview
This document compares two approaches to AI-assisted frontend development: an unconstrained, vague prompt versus a context-rich, spec-driven prompt for building a Profile Settings Form.

## 2. Comparison & Analysis

### Correctness & Type Safety
- **Round 1 (Vague):** The AI generated basic inline state (`useState`) without TypeScript validation or strict schemas. Types were either `any` or loosely defined.
- **Round 2 (Precise):** Implemented strict schema validation using `Zod` and `react-hook-form`. Full TypeScript inferring for form data structure.

### Accessibility (a11y)
- **Round 1 (Vague):** Missing explicit `htmlFor` bindings, `aria-invalid` flags, and error status announcements for screen readers.
- **Round 2 (Precise):** Full keyboard navigation support, semantic HTML elements, accessible form labels, and explicit `aria-describedby` linked to validation messages.

### Edge Cases & Error Handling
- **Round 1 (Vague):** Form submitted even with empty inputs or invalid email strings; no loading UI state during submission.
- **Round 2 (Precise):** Graceful handling of async submission states, character counters on bio input, disabled button states during pending requests, and toast feedback.

## 3. AI Mistake Caught
During Round 1, the AI attempted to handle form validation using custom regex inside an `onChange` handler, which caused unnecessary re-renders and failed to catch boundary cases like trailing whitespaces. In Round 2, moving validation logic strictly to a Zod schema resolved this completely.

## 4. Review Effort
- **Round 1:** Required heavy manual refactoring to make the code production-ready (approx. 20-25 mins of fixing).
- **Round 2:** Required under 3 minutes of code review and verification before it was ready to ship.