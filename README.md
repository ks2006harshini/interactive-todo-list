# Interactive To-Do List with LocalStorage

## Project overview
A beginner-friendly task manager built with HTML, CSS and JavaScript. Users can add tasks, mark them complete, delete them, filter them and clear completed tasks.

## Technologies
- HTML: page structure
- CSS: layout and responsive styling
- JavaScript: DOM manipulation, events and task state
- localStorage: browser-based data persistence

## How to run
1. Download or clone this project.
2. Open the folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension, or open it directly in a browser.
4. Add a task and refresh the page to test persistence.

## How data is saved and loaded
Tasks are stored in one JavaScript array named `tasks`. When the page starts, `loadTasks()` reads the `tasks` value from localStorage and converts it from JSON text using `JSON.parse()`. Whenever tasks change, `saveTasks()` converts the array to JSON text using `JSON.stringify()` and stores it in localStorage. The app uses `try/catch` when loading to handle invalid saved data safely.

## Features
- Add tasks; empty tasks are ignored
- Mark tasks Done or Undo
- Delete tasks
- All, Active and Done filters
- Remaining-task counter
- Clear completed tasks
- Tasks remain after a page reload
- User task text is inserted with `textContent`

## Testing checklist
- [ ] Add a task
- [ ] Try submitting an empty task
- [ ] Mark a task Done and Undo it
- [ ] Delete a task
- [ ] Test All, Active and Done filters
- [ ] Clear completed tasks
- [ ] Refresh the page and confirm tasks remain
- [ ] Open a private/incognito window and confirm it starts with a separate empty list

## Submission
- Live app link: https://ks2006harshini.github.io/interactive-todo-list/
- Source code link: https://github.com/ks2006harshini/interactive-todo-list.git
- Data storage explanation: see the section above

## Known limitation
Tasks are saved in the current browser on the current device. They are not synced between devices or accounts.
