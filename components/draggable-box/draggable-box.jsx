import React, { useState } from 'react'
import { Rnd } from 'react-rnd';

const DraggableText = ({ children, size, color }) => {
  const [mousePointer, setMousePointer] = useState(false);
  return (
    <div>
      <Rnd className={`${mousePointer ? "border" : ""}`}>
        <div
          className='h-full w-full'
          onMouseEnter={() => setMousePointer(true)}
          onMouseLeave={() => setMousePointer(false)}
          style={{
            fontSize: size,
            color: color,
          }}
        >
          {children}
        </div>
      </Rnd>
    </div>
  )
}

export default DraggableText;
