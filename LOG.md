# Development Log

## Timeline

### Session Start - Project Setup (15 min)

1. Created new Vite + React project with JavaScript template
2. Installed Tailwind CSS and configured it
3. Created folder structure: `components/` and `data/`
4. Deleted unused App.css file

### Mock Data Layer (20 min)

5. Created `mockData.js` with arrays of first names, last names, companies
6. Wrote `generateContacts()` function to create 500 fake contacts
7. Wrote `generateTasks()` function to create sample tasks for first 50 contacts
8. Created `api.js` with fake API functions:
   - Added `delay()` helper for simulating network latency
   - Added `maybeFailWithChance()` for random 10% failures
   - Implemented `getContacts()` with search, sort, and pagination
   - Implemented `getTasksForContact()`, `createTask()`, `updateTask()`, `deleteTask()`

### Contacts Feature (30 min)

9. Built `App.jsx` with:
   - Gradient background styling
   - Two-column layout (contacts | tasks)
   - State for contacts, search, sort, pagination
   - `fetchContacts()` function with error handling
   
10. Built `ContactsList.jsx` with:
    - Search input with debounce (300ms delay)
    - Sort dropdown (first name, last name, date)
    - Loading spinner
    - Error state with retry button
    - Empty state with "clear search" option
    - Contact cards with avatar initial
    - Pagination prev/next buttons
    - Keyboard navigation (Enter/Space to select)
    - ARIA roles for accessibility

### Tasks Feature (30 min)

11. Built `TasksList.jsx` with:
    - Empty state when no contact selected
    - Header with contact name
    - Add Task button
    - List of tasks with:
      - Checkbox for completion
      - Priority badge (color coded)
      - Due date
      - Edit and delete buttons
    - Optimistic updates:
      - Create: add temp task → call API → replace with real
      - Update: update state → call API → rollback on error
      - Toggle: same as update
      - Delete: remove from state → call API → rollback on error

12. Built `TaskForm.jsx` with:
    - Modal overlay with backdrop
    - Form fields: title, description, priority, due date
    - Validation: title required, min 3 chars
    - Error messages
    - Escape key to close
    - Focus management (auto-focus title)
    - Cancel and Submit buttons

### Testing Setup (20 min)

13. Installed testing dependencies:
    - Jest, React Testing Library, jest-dom
    - Babel presets for JSX
    - identity-obj-proxy for CSS mocks

14. Created Jest config (`jest.config.cjs`) and Babel config (`babel.config.cjs`)

15. Wrote unit tests:
    - `TaskForm.test.js`: validation, submission, edit mode
    - `mockData.test.js`: data generation, field validation

16. Installed Playwright and created config

17. Wrote e2e test (`app.spec.js`):
    - Full flow: load → select contact → add task → toggle → delete
    - Search functionality
    - Pagination navigation

### Documentation (15 min)

18. Created README.md with:
    - Feature checklist
    - Setup instructions
    - Available scripts
    - Project structure
    - Trade-offs discussion

19. Created ADR.md with 10 architecture decisions

20. Created this LOG.md file

## Total Time: ~2 hours

## What Went Well

- Vite setup was very fast
- Tailwind made styling quick
- Optimistic updates were straightforward to implement
- Testing setup worked on first try

## What Was Challenging

- Remembering to handle all the edge cases (empty states, loading, errors)
- Making sure keyboard navigation worked properly
- Getting the modal accessibility right (focus, escape key, backdrop click)

## What I Learned

- How to do optimistic updates with rollback
- Debouncing with useEffect cleanup
- ARIA roles for lists (listbox, option, aria-selected)
- Playwright is really nice for e2e tests
