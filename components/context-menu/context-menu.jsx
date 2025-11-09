import React, { useState, useEffect } from 'react';

const ContextMenu = () => {
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });
  const [selectedElement, setSelectedElement] = useState(null);

  useEffect(() => {
    const mainPage = document.getElementById('main-page');

    const handleContextMenu = (e) => {
      e.preventDefault();
      // Only show context menu for Rnd components
      if (e.target.closest('.react-draggable')) {
        setSelectedElement(e.target.closest('.react-draggable'));
        setContextMenu({
          visible: true,
          x: e.clientX,
          y: e.clientY,
        });
      }
    };

    const handleClick = () => {
      setContextMenu({ ...contextMenu, visible: false });
    };

    mainPage.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('click', handleClick);

    return () => {
      mainPage.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const handleDelete = () => {
    if (selectedElement) {
      // Get the grandparent element (2 levels up)
      const grandparent = selectedElement?.parentElement;
      if (grandparent) {
        grandparent.remove();
      }
    }
    setContextMenu({ ...contextMenu, visible: false });
  };

  return contextMenu.visible ? (
    <div
      className="fixed bg-white shadow-lg border rounded-lg py-2 px-4 text-black"
      style={{
        top: contextMenu.y,
        left: contextMenu.x,
        zIndex: 1000,
      }}
    >
      <button
        onClick={handleDelete}
        className="hover:bg-gray-100 w-full text-left px-2 py-1"
      >
        Delete
      </button>
    </div>
  ) : null;
};

export default ContextMenu;