# Modern Task Manager

A clean, modern, and responsive Task Manager application built with React and Vite.

## 🚀 Features

-   **Add Tasks**: Create new tasks with an optional description.
-   **Manage Tasks**: View, edit, delete, and toggle completion status.
-   **Filter**: Easily switch between All, Completed, and Pending tasks.
-   **Persistence**: Auto-saves your tasks to LocalStorage.
-   **Responsive Design**: Works on desktop and mobile.

## 🛠️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── FilterBar.jsx    # Filter buttons
│   ├── TaskForm.jsx     # Input form for new tasks
│   ├── TaskItem.jsx     # Individual task display (view/edit logic)
│   └── TaskList.jsx     # List container (handles empty state)
├── styles/              # Global and Component styles
│   ├── App.css          # Main layout styles
│   └── index.css        # Global variables and reset
├── App.jsx              # Main application logic (State & Methods)
└── main.jsx             # Entry point
```

### Key Components

-   **App.jsx**: The "Brain" of the app. It holds the `tasks` state, handles interaction with LocalStorage, and defines the core functions (`addTask`, `deleteTask`, `toggleTask`, `editTask`).
-   **TaskForm.jsx**: Handles user input. Key logic is preventing empty submissions and expanding the description field on focus.
-   **TaskItem.jsx**: A smart component that handles its own "Edit Mode" state locally, while delegating actual data changes back to `App.jsx`.

## 📦 Setup Instructions

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## 🔮 Future Improvements

-   **Drag & Drop**: Allow reordering of tasks.
-   **Categories/Tags**: Group tasks by project or tag.
-   **Dark Mode Toggle**: Although the structure supports it (using CSS variables), a toggle button would be a nice addition.
-   **Due Dates**: Add date picking functionality.
