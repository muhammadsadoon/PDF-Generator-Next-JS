import React, { useState } from 'react'
import { Rnd } from 'react-rnd';

const DrageShap = ({ shape, color = "red", height = 20, width = 20, className }) => {
    const [mousePointer, setMousePointer] = useState(false);
    return (
        <Rnd
            size={{
                height: height,
                width: width
            }}
            style={{ background: color }}
            className={`${shape == "circle" ? "rounded-full" : ""} ${mousePointer ? "border" : ""} ${className}`}
        >
            <div
                onMouseEnter={() => setMousePointer(true)}
                onMouseLeave={() => setMousePointer(false)}
                className='h-full w-full'
            >
            </div>
        </Rnd>
    )

}

export default React.memo(DrageShap);