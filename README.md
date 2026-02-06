# Todo List Application

A modern, responsive, and feature-rich To-Do List application built with vanilla JavaScript. This application helps you organize your tasks effectively with categorized views for "Today", "Upcoming", and "Completed" tasks.

## Features

- **Task Management**: Easily add, edit, and delete tasks.
- **Task Details**: Include a title, description, and due date for each task.
- **Categorized Views**:
  - **Today**: View tasks due today or overdue.
  - **Upcoming**: View tasks scheduled for future dates.
  - **Completed**: Access your history of finished tasks.
- **Persistent Storage**: Tasks are saved in your browser's LocalStorage, so you won't lose them on refresh.
- **Responsive Design**: Optimized for both desktop and mobile devices with specific headers and navigation for each.
- **Smart Notifications**: specific feedback for actions (e.g., "Task added successfully", "Task date is in the past") using Notyf.
- **Validation**: Prevents adding empty tasks or tasks with past dates (unless for historical tracking purposes, though the code currently restricts past dates for new tasks).

## Technologies Used

- **HTML5**: Semantic markup for structure.
- **CSS3**: Custom styling with Glassmorphism effects, Flexbox, and Grid for layout.
- **JavaScript (ES6+)**: Core logic for DOM manipulation, state management, and LocalStorage interaction.
- **Libraries**: [Notyf](https://github.com/caroso1222/notyf) for toast notifications.
- **Icons**: [Icons8](https://icons8.com/) for UI icons.

## Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/eng-ahmed-mo/to-do-list.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd to-do-list
    ```
3.  **Open the project:**
    - Simply open `index.html` in your web browser.
    - Or use a live server extension (like Live Server in VS Code) for a better experience.

## Usage

1.  **Add a Task**: Click the "Add Task" button. Fill in the title, description, and date. Click "Add Task" to save.
2.  **Edit a Task**: Click the "Edit" button on any task card or within the menu menu (mobile/desktop actions). Update the details and save.
3.  **Complete a Task**: Click the checkbox next to the task title. It will move to the "Completed" tab.
4.  **Delete a Task**: Click the "Delete" button to remove a task permanently.
5.  **Navigate**: Use the navigation tabs (Today, Upcoming, Completed) to filter your tasks.

## Project Structure

```
to-do-list/
├── index.html          # Main page (Today's tasks)
├── upcoming.html       # Upcoming tasks page
├── completed.html      # Completed tasks page
└── resources/
    ├── scripts/
    │   ├── dom.js      # DOM manipulation and rendering logic
    │   └── logic.js    # Data management and LocalStorage logic
    └── styles/
        └── style.css   # Global styles and responsive design
```

## Contributing

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## License

Distributed under the MIT License. See `LICENSE` for more information.
