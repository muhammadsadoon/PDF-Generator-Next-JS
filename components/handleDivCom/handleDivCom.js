// appendReactComponent.js
import ReactDOM from "react-dom/client";

/**
 * Safely appends a React component to a DOM container
 * without removing existing elements.
 *
 * @param {React.ElementType} Component - The React component to render
 * @param {string} containerId - The ID of the parent DOM node
 * @param {object} [props={}] - Optional props to pass into the component
 */
export function appendReactComponent(Component, containerId, props = {}) {
  const container = document.getElementById(containerId);

  if (!container) {
    console.error(`❌ Container with id "${containerId}" not found.`);
    return;
  }

  // ✅ Create a new sub-container for the component
  const newDiv = document.createElement("div");
  container.appendChild(newDiv);

  // ✅ Render React component inside that sub-container
  const root = ReactDOM.createRoot(newDiv);
  root.render(<Component {...props} />);

  return {
    root,
    element: newDiv,
    destroy: () => {
      root.unmount();
      newDiv.remove();
    },
  };
}
