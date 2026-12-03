# to_do_list
# TaskFlow – JavaScript Todo List

A simple, dynamic Todo List application built with vanilla JavaScript, HTML and CSS.

TaskFlow allows users to organise their tasks into projects, assign priorities and due dates, and manage their tasks through a simple interface.

This project was built as part of my journey through [The Odin Project](https://www.theodinproject.com/), with a particular focus on practising JavaScript fundamentals, DOM manipulation, modular programming and application architecture.

## Features

- **Project management:** Create custom projects to organise tasks.
- **Task creation:** Add tasks with a title, description, due date and priority.
- **Task categorisation:** Assign tasks to different projects.
- **Task editing:** Modify existing tasks, including their project assignments.
- **Task deletion:** Remove tasks from projects.
- **Dynamic rendering:** Tasks are displayed and updated without reloading the page.
- **Form validation:** Required fields are validated before submission.
- **Task presentation:** Display task information, including descriptions, due dates and priority levels.

## How to Use

### Getting Started

1. Clone this repository:

   ```bash
   git clone https://github.com/jo-and75/to_do_list.git
   ```

2. Navigate into the project directory:

   ```bash
   cd to_do_list
   ```

3. Install the dependencies, if applicable:

   ```bash
   npm install
   ```

4. Start the development server using the script configured in `package.json`.

   ```bash
   npm run dev
   ```

   If your project uses a different script, check `package.json` for the appropriate command.

5. Open the local development URL provided by your development server.

### Using the Application

1. **Create a project:** Use the plus button beside the Projects heading to create a new project.
2. **Select a project:** Click a project in the sidebar to view its tasks.
3. **Add a task:** Click the Add Task button.
4. **Fill in the details:** Enter a title, description, due date and priority, then select the project to which the task belongs.
5. **Edit a task:** Click Edit on an existing task to modify its details.
6. **Delete a task:** Click Delete to remove a task.

The Inbox project is available by default.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Webpack
- npm

## Project Structure

The application uses JavaScript modules to separate different responsibilities.

| File | Responsibility |
|---|---|
| `index.js` | Main entry point; coordinates application interactions and event listeners. |
| `todos.js` | Manages task data, project data, task operations and rendering. |
| `form.js` | Handles form-related DOM elements and form visibility. |
| `styles.css` | Application styling and layout. |
| `index.html` | Application structure. |

*The project structure may evolve as the application is refactored.*

---

## What I Learned

This project was a significant step in moving from learning individual JavaScript concepts to combining them into a functional application.

Some of the most valuable lessons came from debugging problems and making architectural decisions.

### 1. Event Delegation

One of my favourite discoveries during this project.

Instead of attaching individual event listeners to every dynamically generated task button, I attached a single event listener to the parent container.

Using `event.target` and `classList.contains()`, I could determine which button had been clicked and execute the appropriate functionality.

This was particularly useful because tasks are dynamically created and deleted.

**Key takeaway:** Event delegation makes handling dynamically generated elements considerably easier and reduces the number of event listeners required.

### 2. DOM Element Properties and the `name` Attribute

I discovered how useful the `name` property of form elements can be.

Rather than manually assigning every form input to a corresponding property in my task object, I used the input's `name` attribute to dynamically construct the object.

For example:

```js
const key = domElems[i].name;
task[key] = domElems[i].value;
```

This allowed the form's HTML attributes to determine the property names in my JavaScript object.

It reduced repetitive code and made the implementation more flexible.

### 3. Dot Notation vs Bracket Notation

One of the most memorable debugging lessons from this project.

JavaScript allows objects to be accessed using both dot notation and bracket notation, but they behave differently.

```js
obj.name;
```

Accesses the property literally named `name`.

```js
obj[name];
```

Evaluates the variable `name` and uses its value as the property key.

For example:

```js
const name = "Inbox";

obj.name;  // Looks for the "name" property.
obj[name]; // Looks for the "Inbox" property.
```

This distinction became particularly important when dynamically accessing projects and their corresponding task arrays.

It took a few debugging sessions to fully appreciate the difference!

### 4. Closures and the Module Pattern

I used an Immediately Invoked Function Expression (IIFE) to encapsulate the application's task data.

```js
const toDos = (function() {
    const todoList = { Inbox: [] };

    function getList() {
        return todoList;
    }

    function getKeys() {
        return Object.keys(todoList);
    }

    return { getList, getKeys };
})();
```

This allowed the internal data structure to exist within a private scope while exposing methods to interact with it.

It was a practical application of closures and encapsulation rather than simply learning them theoretically.

### 5. Unique Identifiers

Each task receives a unique identifier using:

```js
crypto.randomUUID();
```

Initially, I used array indices to locate tasks, but I realised that indices can change whenever an element is removed.

Unique IDs provide a more reliable way to identify individual tasks, especially when editing and deleting them.

### 6. Array Manipulation

I made extensive use of array methods, particularly:

- `push()` to add tasks.
- `splice()` to remove tasks.
- `indexOf()` to locate elements.
- `Object.keys()` to retrieve project names.

One small but important lesson was that `splice()` returns an array of removed elements, even when only one element is removed.

This matters when retrieving the actual task:

```js
const removed = array.splice(index, 1);
return removed[0];
```

### 7. Separation of Responsibilities

I initially had functions that performed multiple operations.

For example, my original `removeTask()` function both modified the data structure and updated the DOM.

I later refactored it so that removing a task and rendering the updated task list were separate operations.

This made the function more focused and easier to understand.

It also helped me recognise that data manipulation and DOM manipulation should ideally be kept separate.

---

## Challenges and Design Decisions

### Editing and Cancelling Tasks

Editing tasks was one of the more complicated features to implement.

I needed to:

1. Locate a task using its unique ID.
2. Populate the form with its existing information.
3. Allow the user to modify its properties.
4. Handle cancellation without permanently losing the original task.

My initial implementation temporarily removed the task from its project array and stored it separately so it could be restored if editing was cancelled.

Although functional, this introduced additional state and complexity.

A future refactor will allow existing tasks to be edited directly without removing and recreating them.

### Managing Multiple Projects

I chose an object-based data structure in which each project name corresponds to an array of tasks.

For example:

```js
{
    Inbox: [],
    University: [],
    Personal: []
}
```

This made it relatively straightforward to retrieve tasks belonging to a particular project.

It also introduced the need to understand dynamic property access using bracket notation.

### Dynamic DOM Rendering

Since tasks are created dynamically, the interface needs to be updated whenever the underlying data changes.

I implemented a rendering function that clears the current task display and reconstructs it using the selected project's task array.

This helped me understand the relationship between application state and the DOM.

---

## Future Improvements

This is an initial version, and there are several things I intend to improve:

- [ ] Implement localStorage or another persistence mechanism so tasks survive page reloads.
- [ ] Refactor task editing to update existing objects rather than removing and recreating them.
- [ ] Further separate data-management logic from DOM manipulation.
- [ ] Improve module independence and reduce unnecessary dependencies.
- [ ] Improve form and application state management.
- [ ] Add overdue-task indicators.
- [ ] Improve task filtering and sorting.
- [ ] Improve accessibility and keyboard navigation.

## Final Reflections

This project took approximately three to four days to build.

Although the implementation is not perfect, it taught me considerably more than simply completing isolated JavaScript exercises.

I had to think about how data should be structured, how different parts of an application communicate, how dynamically generated elements should respond to events, and how to manage state when users interact with the application.

Most importantly, I learned that getting something working and designing something maintainable are two different challenges.

There are decisions in this first draft that I would approach differently now, particularly around editing tasks, module dependencies and separating application logic from DOM manipulation.

That's part of the learning process.

**This project represents an important milestone in my journey from learning JavaScript syntax to building applications with it.**

---

*Built with JavaScript, curiosity, and a few frustrating encounters with bracket notation.* 
