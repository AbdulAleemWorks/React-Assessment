# Architecture Decision Records

## ADR-001: Use Vite + React (not Next.js)

**Decision**: Use Vite with React 19 as the build tool.

**Reasoning**: 
- Vite is fast and simple to set up
- We don't need server-side rendering for this project
- Simpler than Next.js for a client-only app

---

## ADR-002: JavaScript instead of TypeScript

**Decision**: Use plain JavaScript (.jsx files).

**Reasoning**:
- Easier to read 
- Less boilerplate
- TypeScript would add complexity without much benefit for a small project

---

## ADR-003: Tailwind CSS for Styling

**Context**: Need consistent styling approach.

**Decision**: Use Tailwind CSS with the new Vite plugin.

**Reasoning**:
- Fast to write styles inline
- Consistent design system out of the box
- No need to manage separate CSS files
- Dark theme is easy with Tailwind

---

## ADR-004: In-Memory Data Store

**Decision**: Store contacts and tasks in JavaScript variables in `api.js`.

**How it works**:
- `mockData.js` generates 10,000 contacts on first load
- `api.js` imports and stores them in arrays
- All CRUD operations modify these arrays
- Data resets when the page refreshes

**Trade-off**: Data doesn't persist, but this keeps the project simple.

---

## ADR-005: Simulated API with Delays and Errors

**Context**: Need to demonstrate loading states and error handling.

**Decision**: Add fake delay (300ms) and 10% random failure rate to API functions.

**How it works**:
```javascript
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const maybeFailWithChance = (rate = 0.1) => {
  if (Math.random() < rate) {
    throw new Error('Network error');
  }
};
```

**Why**: This shows how the app handles real-world scenarios like slow networks and API failures.

---

## ADR-006: Optimistic Updates with Rollback

**Context**: Need to show optimistic UI updates.

**Decision**: Update state immediately, then call API. Rollback if API fails.

**Example flow (delete task)**:
1. Save current tasks array
2. Remove task from state (instant UI update)
3. Call delete API
4. If API fails, restore saved array and show error

**Why**: Makes the app feel faster and more responsive.

---

## ADR-007: Simple useState for State Management

**Context**: Could use Redux, Zustand, Context API, etc.

**Decision**: Just use React's built-in `useState` and `useCallback` hooks.

**Reasoning**:
- Project is small enough that useState is sufficient
- Less code to write and understand
- No extra dependencies
- State is mostly local to components anyway

**If the app grew**, I would consider:
- Context for shared state (like selected contact)
- React Query for data fetching
- Zustand for complex global state

---

## ADR-008: Debounced Search

**Context**: Search triggers API call. Don't want to call API on every keystroke.

**Decision**: Debounce search input by 300ms in ContactsList.

**How it works**:
```javascript
useEffect(() => {
  const timer = setTimeout(() => {
    onSearchChange(searchInput);
  }, 300);
  return () => clearTimeout(timer);
}, [searchInput]);
```

**Why**: Reduces unnecessary API calls while typing.

---

## ADR-009: Jest for Unit Tests, Playwright for E2E

**Context**: Assessment requires tests.

**Decision**: 
- Jest + React Testing Library for component tests
- Playwright for end-to-end tests

**Reasoning**:
- Jest is the standard for React testing
- Playwright is modern and works well with Vite
- Both are well-documented and easy to set up

---

## ADR-010: Accessibility Features

**Context**: Assessment mentions accessibility and keyboard navigation.

**Features implemented**:
- `role="listbox"` and `role="option"` on contacts list
- `aria-selected` for selected contact
- `aria-label` on buttons and inputs
- `tabIndex` for keyboard focus
- Escape key closes modal
- Enter key selects contact
- Focus goes to title input when modal opens

**Why**: Makes app usable for screen reader users and keyboard-only users.
