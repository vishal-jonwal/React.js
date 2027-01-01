# React.js Notes: Virtual DOM, Fiber Architecture & Reconciliation

## 1. Virtual DOM

**Definition:** Virtual DOM is a lightweight JavaScript representation of the actual browser DOM.

React uses this representation to calculate how the UI should change.

### Real DOM vs Virtual DOM

| Real DOM | Virtual DOM |
|---|---|
| Actual browser DOM | JavaScript representation |
| Contains HTML elements | Contains UI descriptions |
| Updated in the browser | Maintained internally by React |

### Example

React component:

```jsx
function App() {
  return <h1>Hello Vishal</h1>;
}
```

Conceptually, its representation looks like:

```js
{
  type: "h1",
  props: {
    children: "Hello Vishal"
  }
}
```

**Remember:** This is a simplified illustration, not React's exact internal structure.

---

## 2. Fiber Architecture

**Definition:** Fiber is React's internal architecture that manages rendering work, scheduling and prioritization.

Fiber was introduced in React 16.

### Why was Fiber introduced?

Fiber helps React:

1. Break rendering work into smaller units.
2. Prioritize important updates.
3. Pause and resume rendering work.
4. Discard outdated rendering work.
5. Keep the user interface responsive.

### Fiber Tree

Fiber organizes component work in a tree-like structure.

Three important properties:

- `child` – First child node.
- `sibling` – Next sibling node.
- `return` – Parent node.

Example:

```text
          App
           |
          div
        /     \
      h1       p
```

### Important Point

Fiber is an internal React architecture. It is not a separate library or something developers normally need to create manually.

---

## 3. Reconciliation

**Definition:** Reconciliation is the process React uses to determine what changes are required when the UI is updated.

### Example

Previous UI:

```text
Hello Vishal
Count: 0
```

New UI:

```text
Hello Vishal
Count: 1
```

React compares the previous and next UI representations.

| Element | Previous | New |
|---|---|---|
| Heading | Hello Vishal | Hello Vishal |
| Count | 0 | 1 |

React identifies that the count has changed.

This comparison process is called reconciliation.

### Important concepts

- Diffing: Finding differences between UI trees.
- Reconciliation: Determining the required updates.
- Commit Phase: Applying the required changes to the actual DOM.

---

## 4. How They Work Together

When a user clicks a button:

1. State update is scheduled.
2. React renders the component again.
3. React creates the next UI representation.
4. Fiber manages the rendering work.
5. Reconciliation determines the differences.
6. Commit phase applies the necessary DOM updates.
7. Browser displays the updated UI.

**Remember:** Fiber is the architecture used to manage rendering and reconciliation. It is not simply another sequential step after Virtual DOM.

---

## 5. Practical React Example

```jsx
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Hello Vishal</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;
```

### What happens when you click Increase?

1. `setCount()` schedules a state update.
2. React renders the component again.
3. Fiber manages the rendering work.
4. Reconciliation determines what changed.
5. Commit phase updates the necessary DOM content.

---

## 6. Difference Between All Three

| Feature | Virtual DOM | Fiber | Reconciliation |
|---|---|---|---|
| Meaning | UI representation | Internal architecture | Update comparison process |
| Purpose | Represent UI | Manage rendering work | Determine changes |
| Main role | UI description | Scheduling and processing | Find differences |
| Used in | React | React | React |

---

## 7. React Interview Questions

1. What is Virtual DOM?
2. What is the difference between Real DOM and Virtual DOM?
3. What is React Fiber?
4. Why was Fiber introduced?
5. What is reconciliation?
6. What is diffing in React?
7. What is the difference between Render Phase and Commit Phase?
8. What are child, sibling and return in Fiber?
9. What is the role of keys in reconciliation?

---

## 8. Quick Revision

- **Virtual DOM:** JavaScript representation of UI.
- **Fiber:** React's internal rendering architecture.
- **Reconciliation:** Determines what changed between UI trees.
- **Diffing:** Identifies differences.
- **Render Phase:** Calculates the next UI.
- **Commit Phase:** Applies changes to the DOM.

### One-Line Interview Answer

React uses an in-memory representation of the UI, Fiber architecture to manage rendering work, and reconciliation to determine the changes required before committing updates to the actual DOM.