
## Features

- ✅ **Contacts List** - View **10,000+ contacts** with search, sort, and pagination
- ✅ **Search** - Filter contacts by name or email (with debounce)
- ✅ **Sort** - Sort by first name, last name, or date added
- ✅ **Pagination** - Navigate through pages of contacts
- ✅ **Responsive Design** - Optimized for mobile and desktop
  - **Mobile**: Switches between Contact List and Task Panel
  - **Desktop**: Split view showing both simultaneously
- ✅ **Tasks** - View tasks for each contact
- ✅ **Add/Edit Tasks** - Create and edit tasks with form validation
- ✅ **Task Modal** - Centered modal with close button and accessible controls
- ✅ **Toggle Tasks** - Mark tasks as complete/incomplete
- ✅ **Delete Tasks** - Remove tasks with confirmation
- ✅ **Optimistic Updates** - UI updates immediately, rolls back on error
- ✅ **Error Handling** - Shows error messages with retry button
- ✅ **Keyboard Navigation** - Navigate with keyboard (Tab, Enter, Escape)
- ✅ **Accessibility** - ARIA labels and roles

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm

### Installation

```bash
# Clone or unzip the project
cd contact-tasks-manager

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run test` | Run Jest unit tests |
| `npm run test:e2e` | Run Playwright e2e tests |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## Project Structure

```
src/
├── components/
│   ├── ContactsList.jsx   # Contacts list with search/sort/pagination
│   ├── TasksList.jsx      # Tasks list with CRUD operations
│   └── TaskForm.jsx       # Modal form for creating/editing tasks
├── data/
│   ├── mockData.js        # Generates 10,000 fake contacts
│   └── api.js             # Fake API with delay and error simulation
├── App.jsx                # Main app component with responsive layout
├── main.jsx               # React entry point
└── index.css              # Tailwind CSS import
```

## Performance & Scaling

This app handles **10,000+ contacts** entirely in memory.
- **Filtering**: Efficient array filtering handles search/sort instantly (~10ms for 10k items).
- **Rendering**: Uses pagination (20 items/page) so the DOM remains light. Virtualization was considered but found unnecessary for this page size.
- **Mobile**: Layout adapts to show only one panel at a time on small screens.



1. **Simple state with useState** - Used React's built-in hooks instead of Redux or Zustand. It's simpler and works fine even for the responsive layout switching.

2. **In-memory data** - Data resets on page refresh. A real app would use a database.

3. **No Virtualization** - With pagination, we don't render 10k rows. If requirements changed to "infinite scroll", I would add `react-window`.

4. **Tailwind Utility Classes** - Used `hidden lg:block` for responsive design instead of complex CSS media queries or `useMediaQuery` hooks.

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server  
- **Tailwind CSS** - Styling
- **Jest + React Testing Library** - Unit tests
- **Playwright** - E2E tests
